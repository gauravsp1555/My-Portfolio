import "./magicui.css";

function Marquee({ items, label = "Core technologies" }) {
  return (
    <div className="mui-marquee" role="region" aria-label={label}>
      <div className="mui-marquee-track">
        {items.map((item) => (
          <span className="mui-marquee-item" key={item}>
            <span>{item}</span>
            <span className="mui-marquee-sep" aria-hidden="true" />
          </span>
        ))}
      </div>
      <div className="mui-marquee-track" aria-hidden="true">
        {items.map((item) => (
          <span className="mui-marquee-item" key={`dup-${item}`}>
            <span>{item}</span>
            <span className="mui-marquee-sep" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
