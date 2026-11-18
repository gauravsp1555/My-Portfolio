"use client";
// beui.dev/components/motion/timeline

import {
  animate,
  type AnimationPlaybackControls,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { capturePointer, releasePointer, TOUCH_GESTURE_CLASS } from "@/lib/touch";
import { cn } from "@/lib/utils";
import { ExternalLink, Code } from "lucide-react";
import "./timeline.css";

// Timeline-specific: a release spring that takes the flick velocity, so the
// track coasts on past the finger and settles onto an event without a step.
const GLIDE_SPRING = { stiffness: 120, damping: 24, mass: 1 };

// Projected events per unit of release velocity (events/s), capped.
const FLICK_MOMENTUM = 0.3;
const MAX_FLICK_EVENTS = 4;

// Pointer travel before a press becomes a drag. Below it the press is a click.
const DRAG_THRESHOLD = 4;

// Past either end the track follows the pointer at this fraction.
const RUBBER_BAND = 0.3;

// Neighbours rest at this scale, veiled by SIDE_DIM; the focused event sits at full strength.
const SIDE_SCALE = 0.72;

// Year numerals drift at this fraction of the track speed, so they read as a
// far layer behind the cards.
const YEAR_PARALLAX = 0.5;

// Gap above the year numerals, as a fraction of their font size.
const YEAR_INSET = 0.33;

// Cards sit on the stage middle, between two equal bands
const CARD_CENTER = 0.5;

// Each gap between cards holds a group of ticks
const GAP_TICKS = 5;
const GAP_TICK_SPAN = 0.7;
const TICK_SHORT = 0.13;
const TICK_TALL = 0.2;

export type TimelineEvent = {
  /** Stable identity, used for `value` and React keys. */
  id: string;
  /** ISO date string or Date. Read in UTC. */
  date: string | Date;
  title: string;
  /** Visual image or component shown inside the card. */
  image?: string;
  media?: ReactNode;
  category?: string;
  categoryLabel?: string;
  description?: string;
  highlights?: string[];
  tags?: string[];
  githubUrl?: string;
  liveUrl?: string;
  likes?: string;
  meta?: ReactNode;
};

export interface TimelineProps {
  events: TimelineEvent[];
  /** Focused event id (controlled). */
  value?: string;
  /** Initially focused event id (uncontrolled). Defaults to the first event. */
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Card width in px at full size. Shrinks to fit narrow containers. */
  itemWidth?: number;
  /** Stage height in px. */
  height?: number;
  /** Large year numerals drifting behind the cards. */
  years?: boolean;
  /** A group of ticks in each gap between cards. */
  ruler?: boolean;
  /** Lines fanning from the top and bottom center to the cards near the center. */
  cables?: boolean;
  formatDate?: (date: Date) => string;
  formatYear?: (date: Date) => string;
  "aria-label"?: string;
  className?: string;
}

const MONTH = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

function toDate(date: string | Date) {
  return typeof date === "string" ? new Date(date) : date;
}

function defaultFormatYear(date: Date) {
  return `’${String(date.getUTCFullYear()).slice(-2)}`;
}

function defaultFormatDate(date: Date) {
  return `${MONTH.format(date)} ${date.getUTCDate()} ${defaultFormatYear(date)}`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Card center relative to the stage center. */
function cardX(o: number, { step, near }: Geometry) {
  const a = Math.abs(o);
  return Math.sign(o) * (a <= 1 ? a * near : near + (a - 1) * step);
}

function cardScale(o: number) {
  return 1 - (1 - SIDE_SCALE) * Math.min(Math.abs(o), 1);
}

type Geometry = {
  /** Track px per event. */
  step: number;
  /** Card width at full size. */
  cardWidth: number;
  /** Distance from the focused card's center to a neighbour's. */
  near: number;
  halfWidth: number;
};

function TimelineCard({
  scroll,
  index,
  geometry,
  event,
  dateLabel,
  active,
  onSelect,
  onKeyDown,
  cardRef,
}: {
  scroll: MotionValue<number>;
  index: number;
  geometry: Geometry;
  event: TimelineEvent;
  dateLabel: string;
  active: boolean;
  onSelect: (index: number) => void;
  onKeyDown: (e: ReactKeyboardEvent<HTMLDivElement>, index: number) => void;
  cardRef: (node: HTMLDivElement | null) => void;
}) {
  const { cardWidth } = geometry;
  const offset = useTransform(scroll, (s) => index - s);
  const x = useTransform(offset, (o) => cardX(o, geometry));
  const scale = useTransform(offset, cardScale);
  const zIndex = useTransform(offset, (o) => 100 - Math.round(Math.abs(o) * 10));
  const cardOpacity = useTransform(
    offset,
    (o) => 1 - 0.45 * Math.min(Math.abs(o), 1),
  );

  const hasDifferentLiveUrl =
    event.liveUrl &&
    event.liveUrl !== event.githubUrl &&
    !event.liveUrl.includes("github.com");

  const primaryActionUrl =
    hasDifferentLiveUrl && event.liveUrl
      ? event.liveUrl
      : event.githubUrl || "#";

  const displayDate = typeof event.date === "string" ? event.date : dateLabel;

  return (
    <motion.li
      data-slot="timeline-event"
      data-active={active || undefined}
      className="absolute left-1/2"
      style={{
        top: `${CARD_CENTER * 100}%`,
        x,
        scale,
        opacity: cardOpacity,
        zIndex,
        width: cardWidth,
        marginLeft: -cardWidth / 2,
        listStyle: "none",
      }}
    >
      <div className="relative -translate-y-1/2" style={{ width: "100%" }}>
        <div
          ref={cardRef}
          role="button"
          tabIndex={active ? 0 : -1}
          aria-current={active ? "step" : undefined}
          aria-label={event.title}
          onClick={() => {
            if (!active) onSelect(index);
          }}
          onKeyDown={(e) => onKeyDown(e, index)}
          className={`portfolio-timeline-card ${active ? "active-card" : "inactive-card"}`}
          style={{ cursor: active ? "default" : "pointer" }}
        >
          {/* 1. Project Image with centered View Project pill button */}
          <div className="portfolio-card-media">
            {event.image ? (
              <img
                src={event.image}
                alt={event.title}
                className="portfolio-card-media-img"
                loading="lazy"
                decoding="async"
              />
            ) : event.media ? (
              <div style={{ width: "100%", height: "100%" }}>{event.media}</div>
            ) : (
              <div style={{ width: "100%", height: "100%", background: "#1a1333" }} />
            )}

            <div className="portfolio-card-media-overlay" />

            {primaryActionUrl && primaryActionUrl !== "#" && (
              <a
                href={primaryActionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card-view-btn"
                onClick={(e) => e.stopPropagation()}
                title={`Open project: ${event.title}`}
              >
                <ExternalLink size={13} />
                <span>View Project</span>
              </a>
            )}
          </div>

          {/* 2. Category badge & Date row */}
          <div className="portfolio-card-meta-row">
            <span className="portfolio-card-category-pill">
              {event.categoryLabel || "Featured Project"}
            </span>
            <span className="portfolio-card-date">{displayDate}</span>
          </div>

          {/* 3. Title */}
          <h3 className="portfolio-card-title">{event.title}</h3>

          {/* 4. Description */}
          {event.description && (
            <p className="portfolio-card-desc">{event.description}</p>
          )}

          {/* 5. Key Highlights Box */}
          {event.highlights && event.highlights.length > 0 && (
            <div className="portfolio-card-highlights">
              {event.highlights.map((h, i) => (
                <div key={i} className="portfolio-card-highlight-item">
                  <span className="portfolio-card-highlight-bullet">•</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          )}

          {/* 6. Tech Stack Badges Row */}
          {event.tags && event.tags.length > 0 && (
            <div className="portfolio-card-tags">
              {event.tags.map((tag) => (
                <span key={tag} className="portfolio-card-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* 7. Footer: Source Code & Live App */}
          <div className="portfolio-card-footer">
            {event.githubUrl ? (
              <a
                href={event.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card-source-link"
                onClick={(e) => e.stopPropagation()}
              >
                <Code size={14} />
                <span>Source Code</span>
              </a>
            ) : (
              <div />
            )}

            {hasDifferentLiveUrl && event.liveUrl && (
              <a
                href={event.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card-live-link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Live App</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  );
}

// Cables reach this far across a card's half-width, so they meet its top edge
// just inside the corners.
const CABLE_REACH = 0.8;
const CABLE_HOLD = 1;
const CABLE_FADE = 1.6;

function Cables({
  scroll,
  index,
  geometry,
  height,
}: {
  scroll: MotionValue<number>;
  index: number;
  geometry: Geometry;
  height: number;
}) {
  const { halfWidth, cardWidth } = geometry;
  const offset = useTransform(scroll, (s) => index - s);
  const reach = (o: number) => (cardWidth / 2) * cardScale(o) * CABLE_REACH;
  const left = useTransform(
    offset,
    (o) => halfWidth + cardX(o, geometry) - reach(o),
  );
  const right = useTransform(
    offset,
    (o) => halfWidth + cardX(o, geometry) + reach(o),
  );
  const opacity = useTransform(offset, (o) =>
    clamp((CABLE_FADE - Math.abs(o)) / (CABLE_FADE - CABLE_HOLD), 0, 1),
  );
  const y = height * CARD_CENTER;
  return (
    <motion.g style={{ opacity }}>
      <motion.line x1={halfWidth} y1={0} x2={left} y2={y} />
      <motion.line x1={halfWidth} y1={0} x2={right} y2={y} />
      <motion.line x1={halfWidth} y1={height} x2={left} y2={y} />
      <motion.line x1={halfWidth} y1={height} x2={right} y2={y} />
    </motion.g>
  );
}

function YearMark({
  scroll,
  position,
  step,
  label,
  fontSize,
}: {
  scroll: MotionValue<number>;
  position: number;
  step: number;
  label: string;
  fontSize: number;
}) {
  const x = useTransform(scroll, (s) => (position - s) * step * YEAR_PARALLAX);
  return (
    <motion.div
      aria-hidden="true"
      className="absolute left-1/2 pointer-events-none"
      style={{ x, top: fontSize * YEAR_INSET }}
    >
      <span
        className="block -translate-x-1/2 font-medium leading-none tracking-tighter tabular-nums"
        style={{
          fontSize,
          color: "rgba(168, 85, 247, 0.08)",
          userSelect: "none",
        }}
      >
        {label}
      </span>
    </motion.div>
  );
}

function GapTicks({
  scroll,
  index,
  geometry,
  gap,
}: {
  scroll: MotionValue<number>;
  index: number;
  geometry: Geometry;
  gap: number;
}) {
  const { cardWidth } = geometry;
  const x = useTransform(scroll, (s) => {
    const o = index - s;
    const right = cardX(o, geometry) + (cardWidth * cardScale(o)) / 2;
    const left = cardX(o + 1, geometry) - (cardWidth * cardScale(o + 1)) / 2;
    return (right + left) / 2;
  });
  const spacing = (gap * GAP_TICK_SPAN) / (GAP_TICKS - 1);
  const middle = (GAP_TICKS - 1) / 2;
  return (
    <motion.div
      aria-hidden="true"
      className="absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center pointer-events-none"
      style={{ x, top: `${CARD_CENTER * 100}%`, gap: spacing - 1 }}
    >
      {Array.from({ length: GAP_TICKS }, (_, i) => (
        <span
          key={i}
          className="block w-px rounded-full"
          style={{
            height: cardWidth * (i === middle ? TICK_TALL : TICK_SHORT),
            backgroundColor:
              i === middle ? "rgba(168, 85, 247, 0.5)" : "rgba(168, 85, 247, 0.2)",
          }}
        />
      ))}
    </motion.div>
  );
}

export function Timeline({
  events,
  value,
  defaultValue,
  onValueChange,
  itemWidth = 420,
  height = 760,
  years = true,
  ruler = true,
  cables = true,
  formatDate = defaultFormatDate,
  formatYear = defaultFormatYear,
  "aria-label": ariaLabel = "Projects Timeline",
  className,
}: TimelineProps) {
  const reduce = useReducedMotion() ?? false;
  const hintId = useId();
  const count = events.length;
  const last = Math.max(0, count - 1);

  const [innerValue, setInnerValue] = useState(defaultValue ?? events[0]?.id);
  const activeId = value ?? innerValue;
  const found = events.findIndex((e) => e.id === activeId);
  const activeIndex = found === -1 ? 0 : found;

  const stageRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stageWidth = width || 800;
  const isMobile = stageWidth < 640;
  const responsiveHeight = isMobile ? Math.min(height, 620) : height;
  // Fit nicely on desktop, tablet, and mobile screens
  const cardWidth = Math.min(itemWidth, stageWidth * (isMobile ? 0.90 : 0.44));
  const gap = clamp(cardWidth * 0.16, 28, 68);
  const geometry: Geometry = {
    step: cardWidth * SIDE_SCALE + gap,
    cardWidth,
    near: (cardWidth * (1 + SIDE_SCALE)) / 2 + gap,
    halfWidth: stageWidth / 2,
  };
  const { step } = geometry;

  const scroll = useMotionValue(activeIndex);
  const glideRef = useRef<AnimationPlaybackControls | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const latest = useRef({ events, activeIndex, onValueChange, step, last });
  useLayoutEffect(() => {
    latest.current = { events, activeIndex, onValueChange, step, last };
  });

  const commit = useCallback((index: number) => {
    const { events, activeIndex, onValueChange } = latest.current;
    const event = events[index];
    if (!event || index === activeIndex) return;
    latest.current.activeIndex = index;
    setInnerValue(event.id);
    onValueChange?.(event.id);
  }, []);

  const glidingRef = useRef(false);

  useEffect(
    () =>
      scroll.on("change", (v) => {
        if (glidingRef.current) return;
        commit(clamp(Math.round(v), 0, latest.current.last));
      }),
    [scroll, commit],
  );

  const stopGlide = useCallback(() => {
    glidingRef.current = false;
    glideRef.current?.stop();
    glideRef.current = null;
  }, []);

  const glideTo = useCallback(
    (to: number, velocity = scroll.getVelocity()) => {
      stopGlide();
      commit(to);
      if (reduce) {
        scroll.set(to);
        return;
      }
      glidingRef.current = true;
      glideRef.current = animate(scroll, to, {
        type: "spring",
        ...GLIDE_SPRING,
        velocity,
        restDelta: 0.001,
        onComplete: () => {
          glidingRef.current = false;
          glideRef.current = null;
        },
      });
    },
    [scroll, stopGlide, commit, reduce],
  );

  const settle = useCallback(
    (velocity: number) => {
      const projected =
        scroll.get() +
        clamp(velocity * FLICK_MOMENTUM, -MAX_FLICK_EVENTS, MAX_FLICK_EVENTS);
      glideTo(clamp(Math.round(projected), 0, latest.current.last), velocity);
    },
    [scroll, glideTo],
  );

  const draggingRef = useRef(false);
  useEffect(() => {
    if (draggingRef.current || glidingRef.current) return;
    if (clamp(Math.round(scroll.get()), 0, last) === activeIndex) return;
    glideTo(activeIndex);
  }, [activeIndex, last, scroll, glideTo]);

  const select = useCallback(
    (index: number, focus = false) => {
      const target = clamp(index, 0, latest.current.last);
      glideTo(target);
      if (focus) cardsRef.current[target]?.focus({ preventScroll: true });
    },
    [glideTo],
  );

  const onKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLDivElement>, index: number) => {
      const next =
        e.key === "ArrowRight"
          ? index + 1
          : e.key === "ArrowLeft"
            ? index - 1
            : e.key === "Home"
              ? 0
              : e.key === "End"
                ? latest.current.last
                : null;
      if (next === null) return;
      e.preventDefault();
      select(next, true);
    },
    [select],
  );

  const drag = useRef({
    id: -1,
    startX: 0,
    startScroll: 0,
    moved: false,
    lastX: 0,
    lastT: 0,
    prevX: 0,
    prevT: 0,
  });

  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.button !== 0) return;
    stopGlide();
    const now = performance.now();
    drag.current = {
      id: e.pointerId,
      startX: e.clientX,
      startScroll: scroll.get(),
      moved: false,
      lastX: e.clientX,
      lastT: now,
      prevX: e.clientX,
      prevT: now,
    };
    draggingRef.current = true;
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!draggingRef.current || e.pointerId !== d.id) return;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      d.moved = true;
      capturePointer(e.currentTarget, e.pointerId);
    }
    const raw = d.startScroll - dx / step;
    scroll.set(
      raw < 0
        ? raw * RUBBER_BAND
        : raw > last
          ? last + (raw - last) * RUBBER_BAND
          : raw,
    );
    d.prevX = d.lastX;
    d.prevT = d.lastT;
    d.lastX = e.clientX;
    d.lastT = performance.now();
  };

  const onPointerUp = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!draggingRef.current || e.pointerId !== d.id) return;
    draggingRef.current = false;
    if (!d.moved) return;
    releasePointer(e.currentTarget, e.pointerId);
    const dt = d.lastT - d.prevT;
    const vpx = dt > 0 ? (d.lastX - d.prevX) / dt : 0;
    settle((-vpx * 1000) / step);
  };

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let settleTimer: number | undefined;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      stopGlide();
      const { step, last } = latest.current;
      scroll.set(clamp(scroll.get() + e.deltaX / step, -0.3, last + 0.3));
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(
        () =>
          glideTo(clamp(Math.round(scroll.get()), 0, latest.current.last), 0),
        140,
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(settleTimer);
    };
  }, [scroll, stopGlide, glideTo]);

  useEffect(() => stopGlide, [stopGlide]);

  const dates = useMemo(() => events.map((e) => toDate(e.date)), [events]);

  const yearMarks = useMemo(() => {
    const marks: { key: string; label: string; position: number }[] = [];
    let previous: number | null = null;
    dates.forEach((date, i) => {
      const year = date.getUTCFullYear();
      if (year === previous) return;
      previous = year;
      marks.push({
        key: String(year),
        label: formatYear(date),
        position: i === 0 ? 0 : i - 0.5,
      });
    });
    return marks;
  }, [dates, formatYear]);

  return (
    <section
      ref={stageRef}
      aria-label={ariaLabel}
      aria-describedby={hintId}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={cn(
        "relative w-full cursor-grab touch-pan-y overscroll-x-contain [clip-path:inset(0)] active:cursor-grabbing",
        TOUCH_GESTURE_CLASS,
        className,
      )}
      style={{
        height: responsiveHeight,
        maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <p id={hintId} className="sr-only">
        Use left and right arrow keys to glide through projects.
      </p>

      {/* Floating Parallax Year Marks in Background */}
      {years
        ? yearMarks.map((mark) => (
            <YearMark
              key={mark.key}
              scroll={scroll}
              position={mark.position}
              step={step}
              label={mark.label}
              fontSize={isMobile ? Math.min(responsiveHeight * 0.12, 60) : responsiveHeight * 0.22}
            />
          ))
        : null}

      {/* Suspension Cables Anchoring Cards */}
      {cables ? (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
          fill="none"
          stroke="rgba(168, 85, 247, 0.22)"
          strokeWidth={1}
          style={{
            maskImage: "linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)",
          }}
        >
          {events.map((event, i) => (
            <Cables
              key={event.id}
              scroll={scroll}
              index={i}
              geometry={geometry}
              height={responsiveHeight}
            />
          ))}
        </svg>
      ) : null}

      {/* Center Axis Playhead Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, transparent, rgba(6, 182, 212, 0.6) 8%, rgba(168, 85, 247, 0.8) 50%, rgba(6, 182, 212, 0.6) 92%, transparent)",
        }}
      />

      {/* Ruler Gap Ticks */}
      {ruler
        ? events.slice(0, -1).map((event, i) => (
            <GapTicks
              key={event.id}
              scroll={scroll}
              index={i}
              geometry={geometry}
              gap={gap}
            />
          ))
        : null}

      {/* Render All Cards */}
      <ul className="absolute inset-0" style={{ margin: 0, padding: 0 }}>
        {events.map((event, i) => (
          <TimelineCard
            key={event.id}
            scroll={scroll}
            index={i}
            geometry={geometry}
            event={event}
            dateLabel={formatDate(dates[i])}
            active={i === activeIndex}
            onSelect={select}
            onKeyDown={onKeyDown}
            cardRef={(node) => {
              cardsRef.current[i] = node;
            }}
          />
        ))}
      </ul>
    </section>
  );
}
