import { useState, useRef, useMemo } from "react";
import {
  BedDouble,
  IndianRupee,
  UserPlus,
  LogOut,
  Sun,
  Moon,
  RotateCcw,
  Check,
  Search,
  Layers,
  Server,
  Database,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";
import BorderBeam from "./magicui/BorderBeam";
import MagicCard from "./magicui/MagicCard";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import "./PunePGShowcase.css";

const INITIAL_BEDS = [
  {
    id: "F101-A",
    room: "101",
    floor: "Floor 1",
    sharing: "2-Sharing",
    rent: 8000,
    deposit: 15000,
    occupied: true,
    tenant: "Aarav Kulkarni",
    phone: "98230 11204",
    paid: 8000,
  },
  {
    id: "F101-B",
    room: "101",
    floor: "Floor 1",
    sharing: "2-Sharing",
    rent: 8000,
    deposit: 15000,
    occupied: false,
    tenant: null,
    phone: "",
    paid: 0,
  },
  {
    id: "F102-A",
    room: "102",
    floor: "Floor 1",
    sharing: "2-Sharing",
    rent: 8500,
    deposit: 15000,
    occupied: true,
    tenant: "Rohan Deshmukh",
    phone: "97654 22819",
    paid: 4500,
  },
  {
    id: "F102-B",
    room: "102",
    floor: "Floor 1",
    sharing: "2-Sharing",
    rent: 8500,
    deposit: 15000,
    occupied: true,
    tenant: "Pranav Joshi",
    phone: "99210 34091",
    paid: 0,
  },
  {
    id: "F201-A",
    room: "201",
    floor: "Floor 2",
    sharing: "3-Sharing",
    rent: 6500,
    deposit: 12000,
    occupied: true,
    tenant: "Sahil Patil",
    phone: "98901 44512",
    paid: 6500,
  },
  {
    id: "F201-B",
    room: "201",
    floor: "Floor 2",
    sharing: "3-Sharing",
    rent: 6500,
    deposit: 12000,
    occupied: false,
    tenant: null,
    phone: "",
    paid: 0,
  },
];

const SCREENS = [
  { id: "beds", label: "Beds", fullLabel: "Bed matrix", icon: BedDouble },
  { id: "rent", label: "Rent", fullLabel: "Rent & payments", icon: IndianRupee },
  { id: "checkin", label: "Check-in", fullLabel: "Onboard tenant", icon: UserPlus },
  { id: "checkout", label: "Checkout", fullLabel: "Deposit refund", icon: LogOut },
];

const ARCHITECTURE = [
  { icon: Smartphone, label: "React Native + Expo 57", detail: "Expo Router, TypeScript, Reanimated" },
  { icon: Server, label: "Python FastAPI", detail: "Async REST API, Pydantic validation" },
  { icon: Database, label: "MongoDB (Motor)", detail: "Properties, tenants & payment ledgers" },
  { icon: Layers, label: "5-level hierarchy", detail: "Location → Building → Floor → Flat → Bed" },
];

function formatINR(num) {
  return `₹${Number(num).toLocaleString("en-IN")}`;
}

function PunePGShowcase() {
  const [beds, setBeds] = useState(INITIAL_BEDS);
  const [activeScreen, setActiveScreen] = useState("beds");
  const [phoneDark, setPhoneDark] = useState(true);
  const [bedFilter, setBedFilter] = useState("ALL");
  const [rentFilter, setRentFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBedId, setSelectedBedId] = useState(null);
  const [toast, setToast] = useState("");

  // Check-in form state
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newBedId, setNewBedId] = useState("F101-B");

  // Checkout state
  const [checkoutBedId, setCheckoutBedId] = useState("F102-A");
  const [damageDeduction, setDamageDeduction] = useState("500");

  const wrapRef = useRef(null);
  const screenRef = useRef(null);
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ppg-card", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".ppg-card",
            start: "top 88%",
            once: true,
          },
        });
      });
    },
    { scope: wrapRef }
  );

  useGSAP(
    () => {
      if (prefersReducedMotion() || !screenRef.current) return;
      gsap.fromTo(
        screenRef.current,
        { opacity: 0.45, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, ease: "power2.out", clearProps: "transform,opacity" }
      );
    },
    { scope: screenRef, dependencies: [activeScreen] }
  );

  const stats = useMemo(() => {
    const total = beds.length;
    const occupied = beds.filter((b) => b.occupied).length;
    const vacant = total - occupied;
    const occupancy = Math.round((occupied / total) * 100);
    const collected = beds.reduce((sum, b) => sum + (b.occupied ? b.paid : 0), 0);
    const pending = beds.reduce(
      (sum, b) => sum + (b.occupied ? Math.max(0, b.rent - b.paid) : 0),
      0
    );
    return { total, occupied, vacant, occupancy, collected, pending };
  }, [beds]);

  const vacantBeds = useMemo(() => beds.filter((b) => !b.occupied), [beds]);
  const occupiedBeds = useMemo(() => beds.filter((b) => b.occupied), [beds]);

  const filteredBeds = useMemo(() => {
    return beds.filter((b) => {
      if (bedFilter === "VACANT" && b.occupied) return false;
      if (bedFilter === "BOOKED" && !b.occupied) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          b.id.toLowerCase().includes(q) ||
          b.room.includes(q) ||
          (b.tenant || "").toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [beds, bedFilter, searchQuery]);

  const rentRecords = useMemo(() => {
    return occupiedBeds.filter((b) => {
      if (rentFilter === "PENDING" && b.rent - b.paid <= 0) return false;
      return true;
    });
  }, [occupiedBeds, rentFilter]);

  const activeCheckoutBed =
    occupiedBeds.find((b) => b.id === checkoutBedId) || occupiedBeds[0] || null;
  const pendingOnCheckout = activeCheckoutBed
    ? Math.max(0, activeCheckoutBed.rent - activeCheckoutBed.paid)
    : 0;
  const deductionNum = Math.max(0, Number(damageDeduction) || 0);
  const finalRefund = activeCheckoutBed
    ? activeCheckoutBed.deposit - pendingOnCheckout - deductionNum
    : 0;

  const handleBedTap = (bed) => {
    if (!bed.occupied) {
      setNewBedId(bed.id);
      setActiveScreen("checkin");
      showToast(`Selected vacant bed ${bed.id} for check-in`);
      return;
    }
    setSelectedBedId((prev) => (prev === bed.id ? null : bed.id));
  };

  const handleCollectRent = (bedId) => {
    const target = beds.find((b) => b.id === bedId);
    if (!target) return;
    const due = Math.max(0, target.rent - target.paid);
    setBeds((prev) =>
      prev.map((b) => (b.id === bedId ? { ...b, paid: b.rent } : b))
    );
    showToast(`Collected ${formatINR(due)} from ${target.tenant}`);
  };

  const handleAssignTenant = (event) => {
    event.preventDefault();
    const trimmedName = newName.trim();
    const targetBed = beds.find((b) => b.id === newBedId && !b.occupied) || vacantBeds[0];
    if (!trimmedName || !targetBed) return;

    setBeds((prev) =>
      prev.map((b) =>
        b.id === targetBed.id
          ? {
              ...b,
              occupied: true,
              tenant: trimmedName,
              phone: newPhone.trim() || "98000 00000",
              paid: 0,
            }
          : b
      )
    );
    setCheckoutBedId(targetBed.id);
    setNewName("");
    setNewPhone("");
    setSelectedBedId(targetBed.id);
    const nextVacant = beds.find((b) => !b.occupied && b.id !== targetBed.id);
    if (nextVacant) setNewBedId(nextVacant.id);
    setActiveScreen("beds");
    showToast(`${trimmedName} assigned to ${targetBed.id}`);
  };

  const handleCompleteCheckout = () => {
    if (!activeCheckoutBed) return;
    const leavingName = activeCheckoutBed.tenant;
    const leavingId = activeCheckoutBed.id;
    setBeds((prev) =>
      prev.map((b) =>
        b.id === leavingId
          ? { ...b, occupied: false, tenant: null, phone: "", paid: 0 }
          : b
      )
    );
    setNewBedId(leavingId);
    setSelectedBedId(null);
    setDamageDeduction("0");
    setActiveScreen("beds");
    showToast(`${leavingName} checked out · refund ${formatINR(finalRefund)}`);
  };

  const handleReset = () => {
    setBeds(INITIAL_BEDS);
    setBedFilter("ALL");
    setRentFilter("ALL");
    setSearchQuery("");
    setSelectedBedId(null);
    setNewName("");
    setNewPhone("");
    setNewBedId("F101-B");
    setCheckoutBedId("F102-A");
    setDamageDeduction("500");
    setActiveScreen("beds");
    showToast("Demo reset to sample Pune PG data");
  };

  const selectedBed = beds.find((b) => b.id === selectedBedId && b.occupied) || null;

  return (
    <div ref={wrapRef} className="ppg-wrap">
      <MagicCard className="ppg-card">
        <BorderBeam />

        {/* Left Column — Story, Flow Switcher & Real Architecture */}
        <div className="ppg-info">
          <div className="ppg-meta-row">
            <span className="ppg-flagship-tag">Flagship mobile app</span>
            <span className="ppg-year">2026</span>
          </div>

          <h3 className="ppg-title">Pune PG Connect</h3>
          <p className="ppg-desc">
            A full-stack paying-guest management app built with React Native (Expo 57),
            FastAPI, and MongoDB. Owners manage properties down to individual beds, track
            monthly rent collection, onboard tenants, and calculate checkout deposit
            refunds in one mobile workflow.
          </p>

          <div className="ppg-flow-group">
            <span className="ppg-flow-label">Try the live flows</span>
            <div className="ppg-flow-pills" role="tablist" aria-label="Jump to app screen">
              {SCREENS.map(({ id, fullLabel, icon: Icon }) => {
                const isActive = activeScreen === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ppg-flow-pill ${isActive ? "active" : ""}`}
                    onClick={() => setActiveScreen(id)}
                  >
                    <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{fullLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ppg-arch-grid">
            {ARCHITECTURE.map(({ icon: Icon, label, detail }) => (
              <div className="ppg-arch-item" key={label}>
                <Icon size={15} strokeWidth={1.75} className="ppg-arch-icon" aria-hidden="true" />
                <div>
                  <div className="ppg-arch-title">{label}</div>
                  <div className="ppg-arch-detail">{detail}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="ppg-actions">
            <a
              href="https://github.com/gauravsp1555"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              <span>View on GitHub</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <button type="button" className="ppg-reset-btn" onClick={handleReset}>
              <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Reset demo</span>
            </button>
          </div>
          <p className="ppg-demo-note">
            Interactive browser simulator using sample Pune PG data — state syncs live across all four screens.
          </p>
        </div>

        {/* Right Column — Authentic Interactive Mobile Device Frame */}
        <div className="ppg-phone-col">
          <div className={`ppg-phone ${phoneDark ? "ppg-dark" : "ppg-light"}`} aria-label="Interactive Pune PG Connect app simulator">
            {/* Phone Status Bar */}
            <div className="ppg-status-bar" aria-hidden="true">
              <span>9:41</span>
              <span className="ppg-notch" />
              <span className="ppg-signal">5G</span>
            </div>

            {/* App Header */}
            <div className="ppg-app-header">
              <div>
                <div className="ppg-app-brand">
                  <span className="ppg-brand-dot" aria-hidden="true" />
                  <span>Pune PG Connect</span>
                </div>
                <div className="ppg-app-sub">Hinjewadi · Baner Heights</div>
              </div>
              <button
                type="button"
                className="ppg-theme-btn"
                onClick={() => setPhoneDark((d) => !d)}
                aria-label={phoneDark ? "Switch app preview to light theme" : "Switch app preview to dark theme"}
                title={phoneDark ? "Light theme" : "Dark theme"}
              >
                {phoneDark ? (
                  <Sun size={14} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Moon size={14} strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Live KPI Strip */}
            <div className="ppg-kpi-strip">
              <div className="ppg-kpi">
                <span className="ppg-kpi-val">{stats.occupancy}%</span>
                <span className="ppg-kpi-lbl">Occupied</span>
              </div>
              <div className="ppg-kpi">
                <span className="ppg-kpi-val ppg-val-free">{stats.vacant}</span>
                <span className="ppg-kpi-lbl">Vacant</span>
              </div>
              <div className="ppg-kpi">
                <span className="ppg-kpi-val ppg-val-amber">{formatINR(stats.pending)}</span>
                <span className="ppg-kpi-lbl">Due</span>
              </div>
            </div>

            {/* Live Screen Content */}
            <div ref={screenRef} className="ppg-screen">
              {activeScreen === "beds" && (
                <div className="ppg-screen-inner">
                  <div className="ppg-search-row">
                    <Search size={13} strokeWidth={1.75} aria-hidden="true" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search bed or tenant…"
                      aria-label="Search beds or tenants"
                    />
                  </div>

                  <div className="ppg-chip-row" role="group" aria-label="Filter beds">
                    {["ALL", "VACANT", "BOOKED"].map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        className={`ppg-chip ${bedFilter === filter ? "active" : ""}`}
                        onClick={() => setBedFilter(filter)}
                      >
                        {filter === "ALL"
                          ? `All (${stats.total})`
                          : filter === "VACANT"
                          ? `Vacant (${stats.vacant})`
                          : `Booked (${stats.occupied})`}
                      </button>
                    ))}
                  </div>

                  <div className="ppg-bed-grid">
                    {filteredBeds.map((bed) => (
                      <button
                        key={bed.id}
                        type="button"
                        className={`ppg-bed-tile ${bed.occupied ? "booked" : "free"} ${
                          selectedBedId === bed.id ? "selected" : ""
                        }`}
                        onClick={() => handleBedTap(bed)}
                      >
                        <div className="ppg-bed-top">
                          <span className="ppg-bed-id">{bed.id}</span>
                          <span className="ppg-bed-status">{bed.occupied ? "Booked" : "Free"}</span>
                        </div>
                        <div className="ppg-bed-tenant">
                          {bed.occupied ? bed.tenant : "Tap to check in"}
                        </div>
                        <div className="ppg-bed-meta">
                          {bed.floor} · {formatINR(bed.rent)}/mo
                        </div>
                      </button>
                    ))}
                    {filteredBeds.length === 0 && (
                      <div className="ppg-empty">No beds match that filter.</div>
                    )}
                  </div>

                  {selectedBed && (
                    <div className="ppg-detail-sheet">
                      <div>
                        <div className="ppg-detail-name">{selectedBed.tenant}</div>
                        <div className="ppg-detail-sub">
                          {selectedBed.id} · {selectedBed.phone}
                        </div>
                      </div>
                      <div className="ppg-detail-btns">
                        <button
                          type="button"
                          className="ppg-mini-btn"
                          onClick={() => setActiveScreen("rent")}
                        >
                          Rent
                        </button>
                        <button
                          type="button"
                          className="ppg-mini-btn accent"
                          onClick={() => {
                            setCheckoutBedId(selectedBed.id);
                            setActiveScreen("checkout");
                          }}
                        >
                          Checkout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeScreen === "rent" && (
                <div className="ppg-screen-inner">
                  <div className="ppg-rent-summary">
                    <div>
                      <span className="ppg-rent-sum-lbl">Collected this month</span>
                      <span className="ppg-rent-sum-val">{formatINR(stats.collected)}</span>
                    </div>
                    <div className="ppg-rent-bar-track">
                      <div
                        className="ppg-rent-bar-fill"
                        style={{
                          width: `${
                            stats.collected + stats.pending > 0
                              ? Math.round((stats.collected / (stats.collected + stats.pending)) * 100)
                              : 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="ppg-chip-row">
                    {["ALL", "PENDING"].map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        className={`ppg-chip ${rentFilter === filter ? "active" : ""}`}
                        onClick={() => setRentFilter(filter)}
                      >
                        {filter === "ALL" ? "All residents" : "Pending due"}
                      </button>
                    ))}
                  </div>

                  <div className="ppg-rent-list">
                    {rentRecords.map((rec) => {
                      const due = Math.max(0, rec.rent - rec.paid);
                      return (
                        <div className="ppg-rent-row" key={rec.id}>
                          <div>
                            <div className="ppg-rent-name">{rec.tenant}</div>
                            <div className="ppg-rent-meta">
                              {rec.id} · {formatINR(rec.paid)} / {formatINR(rec.rent)}
                            </div>
                          </div>
                          {due > 0 ? (
                            <button
                              type="button"
                              className="ppg-collect-btn"
                              onClick={() => handleCollectRent(rec.id)}
                            >
                              Collect {formatINR(due)}
                            </button>
                          ) : (
                            <span className="ppg-paid-pill">
                              <Check size={11} strokeWidth={2.5} aria-hidden="true" />
                              Paid
                            </span>
                          )}
                        </div>
                      );
                    })}
                    {rentRecords.length === 0 && (
                      <div className="ppg-empty">All residents have cleared this month&apos;s rent.</div>
                    )}
                  </div>
                </div>
              )}

              {activeScreen === "checkin" && (
                <form className="ppg-screen-inner ppg-form" onSubmit={handleAssignTenant}>
                  {vacantBeds.length === 0 ? (
                    <div className="ppg-empty">
                      All beds are currently occupied. Check out a resident to free a bed.
                    </div>
                  ) : (
                    <>
                      <label className="ppg-field">
                        <span>Select vacant bed</span>
                        <select
                          value={vacantBeds.some((b) => b.id === newBedId) ? newBedId : vacantBeds[0].id}
                          onChange={(e) => setNewBedId(e.target.value)}
                        >
                          {vacantBeds.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.id} · {b.sharing} ({formatINR(b.rent)}/mo)
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="ppg-field">
                        <span>Tenant full name</span>
                        <input
                          type="text"
                          value={newName}
                          onChange={(e) => setNewName(e.target.value)}
                          placeholder="e.g. Aditya Shinde"
                          required
                        />
                      </label>

                      <label className="ppg-field">
                        <span>Mobile number</span>
                        <input
                          type="tel"
                          value={newPhone}
                          onChange={(e) => setNewPhone(e.target.value)}
                          placeholder="98765 43210"
                          inputMode="tel"
                        />
                      </label>

                      <button type="submit" className="ppg-primary-action">
                        Assign bed &amp; create ledger
                      </button>
                    </>
                  )}
                </form>
              )}

              {activeScreen === "checkout" && (
                <div className="ppg-screen-inner ppg-form">
                  {!activeCheckoutBed ? (
                    <div className="ppg-empty">No occupied beds to check out.</div>
                  ) : (
                    <>
                      <label className="ppg-field">
                        <span>Occupied bed</span>
                        <select
                          value={activeCheckoutBed.id}
                          onChange={(e) => setCheckoutBedId(e.target.value)}
                        >
                          {occupiedBeds.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.id} — {b.tenant}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="ppg-field">
                        <span>Damage deductions (₹)</span>
                        <input
                          type="number"
                          min="0"
                          step="100"
                          value={damageDeduction}
                          onChange={(e) => setDamageDeduction(e.target.value)}
                        />
                      </label>

                      <div className="ppg-ledger-box">
                        <div className="ppg-ledger-line">
                          <span>Security deposit</span>
                          <span>{formatINR(activeCheckoutBed.deposit)}</span>
                        </div>
                        <div className="ppg-ledger-line">
                          <span>Pending rent</span>
                          <span className={pendingOnCheckout > 0 ? "ppg-neg" : ""}>
                            − {formatINR(pendingOnCheckout)}
                          </span>
                        </div>
                        <div className="ppg-ledger-line">
                          <span>Deductions</span>
                          <span className={deductionNum > 0 ? "ppg-neg" : ""}>
                            − {formatINR(deductionNum)}
                          </span>
                        </div>
                        <div className="ppg-ledger-line total">
                          <span>Final refund</span>
                          <span>{formatINR(finalRefund)}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="ppg-primary-action"
                        onClick={handleCompleteCheckout}
                      >
                        Complete move-out &amp; free bed
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Live Action Toast */}
            <div className="ppg-toast-slot" aria-live="polite">
              {toast && <span className="ppg-toast">{toast}</span>}
            </div>

            {/* Bottom Navigation Bar */}
            <nav className="ppg-bottom-nav" aria-label="App preview navigation">
              {SCREENS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  className={`ppg-nav-btn ${activeScreen === id ? "active" : ""}`}
                  onClick={() => setActiveScreen(id)}
                  aria-current={activeScreen === id ? "page" : undefined}
                >
                  <Icon size={16} strokeWidth={activeScreen === id ? 2.2 : 1.75} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </MagicCard>
    </div>
  );
}

export default PunePGShowcase;
