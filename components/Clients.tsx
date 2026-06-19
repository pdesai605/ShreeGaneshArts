"use client";

const ROW_1 = [
  "TATA MUMBAI MARATHON",
  "MAHINDRA LOGISTICS",
  "REGENT COLLEGE LONDON",
  "HDFC BANK",
  "ZOMATO EVENTS",
];

const ROW_2 = [
  "RELIANCE RETAIL",
  "CIPLA PHARMA",
  "ITC HOTELS",
  "BLUE DART",
  "AMAZON INDIA",
];

function MarqueeContent({ names }: { names: string[] }) {
  const sequence = [...names, ...names];
  return (
    <>
      {sequence.map((name, i) => (
        <span key={`${name}-${i}`} className="inline-flex items-center">
          <span className="client-name">{name}</span>
          <span className="clients__marquee-gap">·</span>
        </span>
      ))}
    </>
  );
}

function MarqueeRow({
  names,
  direction,
}: {
  names: string[];
  direction: "left" | "right";
}) {
  return (
    <div className="marquee-row">
      <div
        className={`inline-flex ${direction === "left" ? "marquee-left" : "marquee-right"}`}
      >
        <MarqueeContent names={names} />
      </div>
    </div>
  );
}

export default function Clients() {
  return (
    <section className="clients">
      <h2 className="clients__title">TRUSTED BY</h2>
      <div className="marquee-track">
        <MarqueeRow names={ROW_1} direction="left" />
        <MarqueeRow names={ROW_2} direction="right" />
      </div>
    </section>
  );
}
