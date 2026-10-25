import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  ArrowLeft,
  Plus,
  X,
  Menu,
  Play,
  Pause,
  Search,
  Layers3,
  ScanLine,
  ChartNoAxesCombined,
  Check,
  Copy,
  Linkedin,
  Phone,
  Rotate3D,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import data from "./data/portfolio.json";
import { SwipeRail } from "./components/ui/SwipeRail";
import TypeRemixPreloader from "./components/ui/TypeRemixPreloader";
const KeycapOrb = lazy(() => import("./components/ui/KeycapOrb"));
const RidgelineCanvas = lazy(() => import("./components/ui/RidgelineFooter"));
type Media = (typeof data.media)[number];
const mail = `mailto:${data.profile.email}?subject=Creative%20Strategist%20opportunity`;
const pictures = data.media.filter((x) => x.type === "image");
function imageUrl(src: string, width = 800) {
  const url = new URL(src);
  url.searchParams.set("tr", `w-${width},q-85,f-auto`);
  return url.toString();
}
// The owner requested enabled effects; the visitor can pause them persistently.
let motionPaused = false;
try {
  motionPaused = localStorage.getItem("mehdi-motion") === "off";
} catch {}
function useReducedMotion() {
  const [reduce, setReduce] = useState(() => motionPaused);
  useEffect(() => {
    const sync = (event: Event) =>
      setReduce((event as CustomEvent<boolean>).detail);
    window.addEventListener("portfolio-motion", sync);
    return () => window.removeEventListener("portfolio-motion", sync);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = reduce ? "off" : "on";
  }, [reduce]);
  return reduce;
}

function useNearView() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}
function SectionTitle({
  index,
  eyebrow,
  title,
  children,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{index}</span>
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {children && <p className="section-intro">{children}</p>}
    </div>
  );
}
function Intro({ finish }: { finish: () => void }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!reduced) return;
    const timer = setTimeout(finish, 650);
    return () => clearTimeout(timer);
  }, [reduced, finish]);
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <div className="intro-overlay" aria-label="Portfolio introduction">
      <TypeRemixPreloader
        word="MEHDI"
        name="Mehdi Allem"
        discipline="Creative Strategy"
        handle="INSIGHT → IMPACT"
        period="RESEARCH → CREATIVE → GROWTH"
        roles={["Creative Strategy", "Video Editing", "Design", "Performance"]}
        kicker="A creative mind"
        tagline="Human insight. Creative instinct."
        motto="make the next move matter"
        durationMs={3500}
        reducedMotion={reduced}
        onComplete={finish}
        themes={{
          sticker: { bg: "#07101d", accent: "#5283df" },
          felt: { bg: "#10254e" },
          bubble: { bg: "#080e1b", pop: ["#8eb8ff", "#3666ca", "#c7dafa"] },
          script: { bg: "#8cace1", ink: "#081329" },
          stretch: { bg: "#254e97", ink: "#dceaff" },
          vector: { bg: "#0b2348", ink: "#a7cbff" },
          cutout: { bg: "#07101d", accent: "#dce6f4" },
        }}
      />
      <button className="intro-skip glass" onClick={finish}>
        Skip intro <ArrowRight size={15} />
      </button>
    </div>
  );
}
function Nav() {
  const reduced = useReducedMotion();
  const toggleMotion = () => {
    motionPaused = !reduced;
    try {
      localStorage.setItem("mehdi-motion", reduced ? "on" : "off");
    } catch {}
    window.dispatchEvent(
      new CustomEvent("portfolio-motion", { detail: motionPaused }),
    );
  };
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  return (
    <header className="site-header">
      <a className="identity" href="#top" aria-label="Mehdi Allem, back to top">
        <span className="monogram">
          m<span>↗</span>
        </span>
        <span>
          MEHDI
          <br />
          <b>ALLEM</b>
        </span>
      </a>
      <nav
        className={`nav-glass glass ${open ? "is-open" : ""}`}
        id="primary-nav"
        aria-label="Main navigation"
      >
        {[
          ["Work", "work"],
          ["Impact", "impact"],
          ["Process", "process"],
          ["About", "about"],
        ].map(([label, id]) => (
          <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <a className="glass glass-button nav-cta" href={mail}>
        Let’s talk <ArrowUpRight size={17} />
      </a>
      <button
        className="glass motion-control"
        onClick={toggleMotion}
        aria-label={reduced ? "Enable motion effects" : "Pause motion effects"}
        title={reduced ? "Enable motion" : "Pause motion"}
        aria-pressed={!reduced}
      >
        {reduced ? <Play size={15} /> : <Pause size={15} />}
      </button>
      <button
        className="glass mobile-menu icon-button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-controls="primary-nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Hero() {
  const hero = useRef<HTMLElement>(null),
    reveal = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [creative, setCreative] = useState(false);
  const frame = useRef(0);
  const pointer = useRef({ x: -500, y: 0, targetX: -500, targetY: 0 });
  const animatePointer = () => {
    const p = pointer.current;
    p.x += (p.targetX - p.x) * 0.14;
    p.y += (p.targetY - p.y) * 0.14;
    reveal.current?.style.setProperty("--mx", `${p.x}px`);
    reveal.current?.style.setProperty("--my", `${p.y}px`);
    frame.current =
      Math.abs(p.targetX - p.x) + Math.abs(p.targetY - p.y) > 0.2
        ? requestAnimationFrame(animatePointer)
        : 0;
  };
  const move = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = hero.current!.getBoundingClientRect();
    const x = event.clientX - rect.left,
      y = event.clientY - rect.top;
    pointer.current.targetX = x;
    pointer.current.targetY = y;
    if (pointer.current.x < 0) {
      pointer.current.x = x;
      pointer.current.y = y;
    }
    reveal.current?.style.setProperty("--reveal-opacity", "1");
    if (!frame.current) frame.current = requestAnimationFrame(animatePointer);
  };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return (
    <section
      id="top"
      className={`hero ${creative ? "creative-mode" : ""}`}
      ref={hero}
      onPointerMove={move}
      onPointerLeave={() => {
        reveal.current?.style.setProperty("--reveal-opacity", "0");
        cancelAnimationFrame(frame.current);
        frame.current = 0;
      }}
    >
      <div
        className="hero-image"
        style={{ backgroundImage: `url(${imageUrl(data.hero.normal, 1920)})` }}
      />
      <div className="hero-orbit" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>INSIGHT → IMPACT</span>
      </div>
      <div
        className="hero-image hero-portrait"
        style={{ backgroundImage: `url(${imageUrl(data.hero.normal, 1920)})` }}
        aria-hidden="true"
      />
      <div
        ref={reveal}
        className={`hero-image hero-reveal ${creative ? "reveal-all" : ""}`}
        style={{
          backgroundImage: `url(${imageUrl(data.hero.cybernetic, 1920)})`,
        }}
      />
      <div className="hero-shade" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content wrap">
        <div className="hero-status glass">
          <span className="status-dot" />
          {data.profile.availability}
        </div>
        <p className="eyebrow hero-eyebrow">
          CREATIVE STRATEGIST / STRATEGY × CRAFT
        </p>
        <h1>
          Human insight.
          <br />
          Creative instinct.
          <br />
          <span>Measurable growth.</span>
        </h1>
        <p className="hero-description">
          I connect the human behind the click
          <br className="desktop-break" /> to the creative that makes it happen.
        </p>
        <div className="hero-actions">
          <a className="glass glass-button primary" href={mail}>
            Let’s start a conversation <ArrowUpRight size={18} />
          </a>
          <a className="text-link" href="#work">
            Explore my work <ArrowDown size={17} />
          </a>
        </div>
        <div className="hero-footnote micro">
          BASED IN ALGERIA <span>·</span> OPEN TO REMOTE / GLOBAL
        </div>
      </div>
      <button
        className={`reveal-toggle glass ${creative ? "active" : ""}`}
        onClick={() => setCreative(!creative)}
        aria-pressed={creative}
      >
        <ScanLine size={16} />
        <span>{creative ? "Back to human" : "Reveal the creative side"}</span>
      </button>
      <div className="hero-caption micro">
        MEHDI ALLEM
        <br />
        <span>THINKER. MAKER. STRATEGIST.</span>
      </div>
      <a
        className="scroll-cue"
        href="#work"
        aria-label="Scroll to selected work"
      >
        <span />
        <span className="micro">SCROLL TO DISCOVER</span>
      </a>
    </section>
  );
}
function TrustBar() {
  return (
    <div className="trust-bar wrap">
      {[
        ["5+", "Years in creative strategy"],
        ["$280k", "Monthly spend scaled · Huel"],
        ["+21.4%", "Store conversion lift · MANSCAPED"],
        ["−31%", "Customer acquisition cost · Huel"],
      ].map(([value, label]) => (
        <div key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const reset = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
    ref.current?.style.setProperty("--depth-x", "0px");
    ref.current?.style.setProperty("--depth-y", "0px");
  };
  useEffect(reset, [reduce]);
  return (
    <div className="tilt-shell">
      <div
        ref={ref}
        className={`tilt-card ${className}`}
        onPointerMove={(event) => {
          if (reduce || event.pointerType !== "mouse") return;
          const rect =
            event.currentTarget.parentElement!.getBoundingClientRect();
          const x = Math.max(
            0,
            Math.min(1, (event.clientX - rect.left) / rect.width),
          );
          const y = Math.max(
            0,
            Math.min(1, (event.clientY - rect.top) / rect.height),
          );
          const ax = (0.5 - y) * 16,
            ay = (x - 0.5) * 16;
          const vx =
            Math.sin((ay * Math.PI) / 180) * Math.cos((ax * Math.PI) / 180);
          const vy = -Math.sin((ax * Math.PI) / 180);
          const style = event.currentTarget.style;
          style.setProperty("--rx", `${ax}deg`);
          style.setProperty("--ry", `${ay}deg`);
          style.setProperty("--shine-x", `${x * 100}%`);
          style.setProperty("--shine-y", `${y * 100}%`);
          style.setProperty(
            "--foil-angle",
            `${(Math.atan2(vy, vx) * 180) / Math.PI + 135}deg`,
          );
          style.setProperty("--depth-x", `${vx * 45}px`);
          style.setProperty("--depth-y", `${vy * 45}px`);
        }}
        onPointerLeave={reset}
        onPointerCancel={reset}
      >
        {children}
        <div className="card-foil" aria-hidden="true" />
        <div className="card-shine" aria-hidden="true" />
      </div>
    </div>
  );
}
function WorkFolders({
  browse,
}: {
  browse: (brand: string, type?: string) => void;
}) {
  return (
    <section className="section wrap work-section" id="work">
      <SectionTitle
        index="01"
        eyebrow="SELECTED WORK"
        title={
          <>
            Good creative.
            <br />
            <span className="muted">A clear reason behind it.</span>
          </>
        }
      >
        Two different categories. One consistent approach: understand the
        friction, make the idea tangible, and test what moves people.
      </SectionTitle>
      <SwipeRail label="Brand project folders" className="brand-rail">
        {data.brands.map((brand, index) => {
          const samples = pictures
            .filter((x) => x.brand === brand.id)
            .slice(0, 3);
          return (
            <TiltCard
              className={`brand-card brand-${brand.id.toLowerCase()}`}
              key={brand.id}
            >
              <div className="brand-card-top">
                <span className="micro">
                  0{index + 1} / {brand.sector.toUpperCase()}
                </span>
                <ArrowUpRight size={21} />
              </div>
              <div className="folder-stage" aria-hidden="true">
                <div className="folder-back" />
                {samples.map((sample, i) => (
                  <div className={`folder-paper paper-${i}`} key={sample.id}>
                    <img
                      loading="lazy"
                      src={imageUrl(sample.url, 420)}
                      width={sample.width}
                      height={sample.height}
                      alt=""
                    />
                  </div>
                ))}
                <div className="folder-front">
                  <span>
                    {brand.logo ? (
                      <img
                        className="folder-logo"
                        src={brand.logo}
                        alt=""
                        loading="lazy"
                      />
                    ) : (
                      brand.name
                    )}
                  </span>
                  <small>
                    CREATIVE ARCHIVE <span>↗</span>
                  </small>
                </div>
              </div>
              <div className="brand-card-copy">
                <p className="micro">{brand.period}</p>
                <h3>{brand.headline}</h3>
                <div className="folder-actions">
                  <button onClick={() => browse(brand.id, "image")}>
                    Picture ads{" "}
                    <span>
                      {data.media
                        .filter(
                          (x) => x.brand === brand.id && x.type === "image",
                        )
                        .length.toString()
                        .padStart(2, "0")}
                    </span>
                  </button>
                  <button onClick={() => browse(brand.id, "video")}>
                    Video ads{" "}
                    <span>
                      {data.media
                        .filter(
                          (x) => x.brand === brand.id && x.type === "video",
                        )
                        .length.toString()
                        .padStart(2, "0")}
                    </span>
                  </button>
                </div>
              </div>
            </TiltCard>
          );
        })}
      </SwipeRail>
    </section>
  );
}
function formatValue(value: number, unit: string) {
  if (unit === "USD") return `$${value / 1000}k`;
  if (unit === "index") return String(value);
  if (unit === "×") return `${value.toFixed(2)}×`;
  return `${value.toFixed(value < 10 ? 2 : 1)}%`;
}
function Impact() {
  const [selected, setSelected] = useState("MANSCAPED");
  const brand = data.brands.find((x) => x.id === selected)!;
  const first = brand.metrics[0];
  return (
    <section className="section impact-section" id="impact">
      <div className="wrap">
        <SectionTitle
          index="02"
          eyebrow="BUSINESS IMPACT"
          title={
            <>
              The idea is the start.
              <br />
              <span className="muted">The outcome matters.</span>
            </>
          }
        >
          A closer look at the attention, conversion, and efficiency gains
          behind the work.
        </SectionTitle>
        <div className="impact-toolbar">
          <div className="segmented" role="group" aria-label="Brand results">
            {data.brands.map((b) => (
              <button
                aria-pressed={b.id === selected}
                aria-controls="brand-results"
                id={`tab-${b.id}`}
                key={b.id}
                onClick={() => setSelected(b.id)}
              >
                {b.name}
              </button>
            ))}
          </div>
          <span className="micro">
            {brand.period.toUpperCase()} <span className="result-dot" />{" "}
            SELECTED OUTCOMES
          </span>
        </div>
        <div
          id="brand-results"
          role="region"
          aria-labelledby={`tab-${brand.id}`}
          className="results-layout"
          key={selected}
        >
          <div className="primary-result">
            <div className="result-heading">
              <span className="micro">{first.label.toUpperCase()}</span>
              <ArrowUpRight size={20} />
            </div>
            <strong className="giant-stat">
              +{first.relativeChangePercent}
              <span>%</span>
            </strong>
            <p>relative conversion lift</p>
            <div
              className="comparison-chart"
              aria-label={`${first.label}: before ${first.before} percent, after ${first.after} percent`}
            >
              <div className="chart-lines" />
              {[
                ["BEFORE MY WORK", first.before],
                ["AFTER MY WORK", first.after],
              ].map(([label, value], i) => (
                <div className={`chart-column column-${i}`} key={label}>
                  <span>{formatValue(Number(value), first.unit)}</span>
                  <div
                    className="bar"
                    style={{
                      height: `${(Number(value) / Math.max(first.before, first.after)) * 145}px`,
                    }}
                  />
                  <small>{label}</small>
                </div>
              ))}
            </div>
            <p className="result-footnote">
              {first.before.toFixed(2)}% → {first.after.toFixed(2)}% · +
              {(first.after - first.before).toFixed(2)} percentage points
            </p>
          </div>
          <div className="result-grid">
            {brand.metrics.slice(1).map((metric) => (
              <div className="result-tile" key={metric.label}>
                <span className="micro">{metric.label.toUpperCase()}</span>
                <div className="result-values">
                  <span>{formatValue(metric.before, metric.unit)}</span>
                  <ArrowRight size={17} />
                  <strong>{formatValue(metric.after, metric.unit)}</strong>
                </div>
                <span className="delta">
                  {metric.relativeChangePercent > 0 ? "+" : ""}
                  {metric.unit === "index"
                    ? Math.abs(metric.relativeChangePercent)
                    : metric.relativeChangePercent}
                  % {metric.unit === "index" ? "lower CAC" : "relative change"}
                </span>
                {metric.note && <small>{metric.note}</small>}
              </div>
            ))}
            <div className="result-tile velocity-tile">
              <span className="micro">CREATIVE TESTING CAPACITY</span>
              <strong>
                {brand.supportingResults[0].before} →{" "}
                {brand.supportingResults[0].after}
              </strong>
              <p>concepts → structured variants / month</p>
              <span className="delta">
                A structured creative testing system
              </span>
            </div>
          </div>
        </div>
        <details className="strategy-details">
          <summary>
            <span>Inside the {brand.name} strategy</span>
            <Plus size={20} />
          </summary>
          <div className="strategy-body">
            <div>
              <p className="eyebrow">THE CHALLENGE</p>
              <h3>{brand.headline}</h3>
              <p>{brand.challenge}</p>
            </div>
            <div>
              <p className="eyebrow">THE APPROACH</p>
              <ol>
                {brand.approach.map((item, i) => (
                  <li key={item}>
                    <span>0{i + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
function Marquee({ open }: { open: (media: Media) => void }) {
  const [paused, setPaused] = useState(false);
  const chosen = [
    ...pictures.filter((x) => x.brand === "MANSCAPED").slice(0, 5),
    ...pictures.filter((x) => x.brand === "Huel").slice(0, 5),
  ];
  return (
    <section
      className={`marquee-section ${paused ? "paused" : ""}`}
      aria-label="Selected picture ads"
    >
      <div className="marquee-header wrap">
        <span className="micro">FROM THE CREATIVE ARCHIVE</span>
        <button
          className="small-text-button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Resume creative strip" : "Pause creative strip"}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}{" "}
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
      <div className="marquee-window">
        {[chosen.slice(0, 5), chosen.slice(5)].map((row, rowIndex) => (
          <div className={`marquee-track track-${rowIndex}`} key={rowIndex}>
            {[0, 1].map((copy) => (
              <div
                className="marquee-group"
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
              >
                {row.map((item) => (
                  <button
                    key={item.id}
                    className="marquee-item"
                    onClick={() => open(item)}
                    aria-label={`View ${item.alt}`}
                    tabIndex={copy === 1 ? -1 : 0}
                  >
                    <img
                      src={imageUrl(item.url, 500)}
                      loading="lazy"
                      width={item.width}
                      height={item.height}
                      alt={item.alt}
                    />
                    <span>
                      {item.brand} <ArrowUpRight size={16} />
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
function MediaCard({ item, open }: { item: Media; open: () => void }) {
  const [ratio, setRatio] = useState(
    item.type === "image" ? `${item.width}/${item.height}` : "9/16",
  );
  const [failed, setFailed] = useState(false);
  return (
    <button
      className="media-card"
      onClick={open}
      aria-label={`View ${item.alt}`}
    >
      <div className="media-preview" style={{ aspectRatio: ratio }}>
        {item.type === "image" ? (
          <img
            src={imageUrl(item.url, 700)}
            loading="lazy"
            width={item.width}
            height={item.height}
            alt={item.alt}
          />
        ) : failed ? (
          <div className="video-fallback">
            <Play size={38} />
            <span>Play creative</span>
          </div>
        ) : (
          <video
            src={`${item.url}#t=0.001`}
            muted
            playsInline
            preload="metadata"
            onLoadedMetadata={(e) => {
              const v = e.currentTarget;
              if (v.videoWidth && v.videoHeight)
                setRatio(`${v.videoWidth}/${v.videoHeight}`);
            }}
            onError={() => setFailed(true)}
            aria-hidden="true"
          />
        )}
        <span className="media-type">
          {item.type === "video" ? (
            <>
              <Play size={12} fill="currentColor" /> VIDEO
            </>
          ) : (
            "PICTURE"
          )}
        </span>
        <span className="media-open">
          <ArrowUpRight size={20} />
        </span>
      </div>
      <div className="media-caption">
        <div>
          <span className="micro">{item.brand}</span>
          <strong>Creative {item.creative}</strong>
        </div>
        <span className="micro">{item.adId.slice(-5)}</span>
      </div>
    </button>
  );
}
function Vault({
  filter,
  setFilter,
  open,
}: {
  filter: { brand: string; type: string };
  setFilter: (value: { brand: string; type: string }) => void;
  open: (item: Media) => void;
}) {
  const [limit, setLimit] = useState(6);
  const filtered = data.media
    .filter(
      (x) =>
        (filter.brand === "All" || x.brand === filter.brand) &&
        (filter.type === "all" || x.type === filter.type),
    )
    .sort((a, b) => {
      const ai = data.featuredMediaIds.indexOf(a.id),
        bi = data.featuredMediaIds.indexOf(b.id);
      return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
    });
  useEffect(() => setLimit(6), [filter]);
  const shown = filtered.slice(0, limit);
  return (
    <section className="section wrap vault" id="vault">
      <SectionTitle
        index="03"
        eyebrow="THE CREATIVE VAULT"
        title={
          <>
            Behind every scroll-stop,
            <br />
            <span className="muted">there’s a thought process.</span>
          </>
        }
      >
        Explore the work. Open a creative to see it in full, then step into the
        thinking behind the brand strategy.
      </SectionTitle>
      <div className="vault-filters">
        <div className="segmented" aria-label="Filter by brand">
          {["All", "MANSCAPED", "Huel"].map((b) => (
            <button
              key={b}
              aria-pressed={filter.brand === b}
              onClick={() => setFilter({ ...filter, brand: b })}
            >
              {b === "All" ? "All work" : b}
            </button>
          ))}
        </div>
        <div className="type-filters" aria-label="Filter media type">
          {[
            ["all", "Everything"],
            ["image", "Pictures"],
            ["video", "Videos"],
          ].map(([v, label]) => (
            <button
              key={v}
              aria-pressed={filter.type === v}
              onClick={() => setFilter({ ...filter, type: v })}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="micro result-count">
          {filtered.length.toString().padStart(2, "0")} CREATIVES
        </span>
      </div>
      <SwipeRail
        key={`${filter.brand}-${filter.type}`}
        label="Creative gallery"
        className="media-rail"
      >
        {shown.map((item) => (
          <MediaCard key={item.id} item={item} open={() => open(item)} />
        ))}
      </SwipeRail>
      {limit < filtered.length && (
        <button
          className="glass glass-button load-more"
          onClick={() => setLimit(filtered.length)}
        >
          Explore all {filtered.length} creatives <Plus size={18} />
        </button>
      )}
    </section>
  );
}
function CreativeModal({
  item,
  close,
  navigate,
}: {
  item: Media | null;
  close: () => void;
  navigate: (direction: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState("thinking");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (item) {
      dialog.current?.showModal();
      setFailed(false);
      setTab("thinking");
      document.body.style.overflow = "hidden";
    } else {
      dialog.current?.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);
  const brand = item ? data.brands.find((b) => b.id === item.brand)! : null;
  const notes = item
    ? data.caseStudyNotes[item.brand as keyof typeof data.caseStudyNotes]
    : null;
  return (
    <dialog
      ref={dialog}
      className="creative-dialog"
      aria-labelledby="creative-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {item && brand && notes && (
        <div className="dialog-inner">
          <header>
            <div>
              <span className="micro">
                {item.brand} / {item.type === "video" ? "VIDEO" : "PICTURE"}{" "}
                CREATIVE
              </span>
              <h2 id="creative-title">
                Creative {item.creative} <span>· {item.adId}</span>
              </h2>
            </div>
            <button
              className="icon-button"
              aria-label="Close creative viewer"
              onClick={close}
            >
              <X />
            </button>
          </header>
          <div className="dialog-columns">
            <div className="dialog-media">
              {failed ? (
                <div className="playback-error">
                  <p>This media could not load in the player.</p>
                  <a href={item.url} target="_blank" rel="noreferrer">
                    Open the direct file <ArrowUpRight size={16} />
                  </a>
                </div>
              ) : item.type === "video" ? (
                <video
                  key={item.id}
                  src={item.url}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onError={() => setFailed(true)}
                />
              ) : (
                <img
                  src={item.url}
                  alt={item.alt}
                  onError={() => setFailed(true)}
                />
              )}
            </div>
            <aside className="dialog-notes">
              <div
                className="segmented"
                role="group"
                aria-label="Creative context"
              >
                <button
                  aria-pressed={tab === "thinking"}
                  onClick={() => setTab("thinking")}
                >
                  The thinking
                </button>
                <button
                  aria-pressed={tab === "brief"}
                  onClick={() => setTab("brief")}
                >
                  Sample brief
                </button>
              </div>
              {tab === "thinking" ? (
                <div className="notes-copy">
                  <p className="eyebrow">BRAND STRATEGY</p>
                  <h3>{brand.headline}</h3>
                  <p>{brand.summary}</p>
                  <div className="note-rule" />
                  <p className="eyebrow">WHAT I LOOK FOR</p>
                  <p>{notes.diagnosis}</p>
                  <p className="context-note">
                    The results shown on this site describe the wider brand
                    work, rather than the performance of this individual asset.
                  </p>
                </div>
              ) : (
                <div className="notes-copy">
                  <p className="eyebrow">A TESTABLE HYPOTHESIS</p>
                  <h3>Start with a clear question.</h3>
                  <p>{notes.hypothesis}</p>
                  <dl>
                    <dt>Audience friction</dt>
                    <dd>
                      {brand.id === "Huel"
                        ? "Taste, texture, and the tradeoff of a new food habit."
                        : "Attention fatigue and a disconnected ad-to-page journey."}
                    </dd>
                    <dt>Test variable</dt>
                    <dd>
                      Opening hook or core message, with the rest of the
                      creative held consistent.
                    </dd>
                    <dt>Readout</dt>
                    <dd>
                      Hook → hold → click → conversion, interpreted together.
                    </dd>
                  </dl>
                  <p className="context-note">{notes.sampleLabel}</p>
                </div>
              )}
              <a className="glass glass-button" href={mail}>
                Discuss this work <ArrowUpRight size={17} />
              </a>
            </aside>
          </div>
          <footer>
            <button className="small-text-button" onClick={() => navigate(-1)}>
              <ArrowLeft size={16} /> Previous
            </button>
            <span className="micro">AD START: {item.adStartDate}</span>
            <button className="small-text-button" onClick={() => navigate(1)}>
              Next <ArrowRight size={16} />
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
function Parallax() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      { desktop: "(min-width: 900px)", mobile: "(max-width: 899px)" },
      (context) => {
        const desktop = context.conditions?.desktop;
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ref.current,
            start: desktop ? "top top" : "top bottom",
            end: desktop ? "+=650" : "bottom top",
            pin: !!desktop,
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
        timeline
          .fromTo(
            ".landscape-back",
            { y: -28, scale: 1 },
            { y: 28, scale: 1.015 },
            0,
          )
          .fromTo(
            ".parallax-copy",
            { y: desktop ? 30 : 65 },
            { y: desktop ? -125 : -65 },
            0,
          )
          .fromTo(
            ".landscape-front",
            { y: desktop ? 60 : 30, scale: 1 },
            { y: desktop ? -20 : -15, scale: 1.025 },
            0,
          );
      },
      ref,
    );
    return () => media.revert();
  }, [reduce]);
  return (
    <section
      id="perspective"
      ref={ref}
      className="parallax-scene"
      aria-label="Creative philosophy"
    >
      <div className="parallax-viewport">
        <img
          className="landscape-back"
          data-parallax-layer="1"
          src={data.parallax.background}
          alt=""
          aria-hidden="true"
          loading="lazy"
          onLoad={() => ScrollTrigger.refresh()}
        />
        <div className="landscape-overlay" />
        <div className="parallax-copy wrap" data-parallax-layer="3">
          <span className="eyebrow">A LITTLE CLARITY GOES A LONG WAY</span>
          <h2>
            Make the complex
            <br />
            <em>feel obvious.</em>
          </h2>
          <p>
            The strongest creative makes
            <br />
            the next step feel natural.
          </p>
        </div>
      </div>
      <img
        className="landscape-front"
        data-parallax-layer="4"
        src={data.parallax.foreground}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onLoad={() => ScrollTrigger.refresh()}
      />
      <span className="parallax-cross micro">+ STRATEGY IN MOTION +</span>
    </section>
  );
}
function Process() {
  const icons = [Search, Layers3, ScanLine, ChartNoAxesCombined];
  return (
    <section className="section wrap process-section" id="process">
      <SectionTitle
        index="04"
        eyebrow="THE OPERATING SYSTEM"
        title={
          <>
            Good work is a process.
            <br />
            <span className="muted">Here’s mine.</span>
          </>
        }
      >
        From the first customer insight to the next iteration. A repeatable
        framework that keeps craft connected to a business question.
      </SectionTitle>
      <SwipeRail
        label="Four steps in my creative process"
        className="process-rail"
      >
        {data.process.map((step, i) => {
          const Icon = icons[i];
          return (
            <article className="process-step" key={step.number}>
              <div className="step-top">
                <span>{step.number}</span>
                <Icon size={22} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ul>
                {step.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <div className="step-deliverable">
                <span className="micro">THE OUTPUT</span>
                <strong>{step.deliverable}</strong>
              </div>
            </article>
          );
        })}
      </SwipeRail>
    </section>
  );
}
function About() {
  const near = useNearView();
  const wordsRef = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const [skill, setSkill] = useState("Strategy, with the craft to back it up.");
  useEffect(() => {
    if (reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal-word",
        { color: "#526078" },
        {
          color: "#f0f4fa",
          stagger: 0.13,
          ease: "none",
          scrollTrigger: {
            trigger: wordsRef.current,
            start: "top 85%",
            end: "bottom 42%",
            scrub: true,
          },
        },
      );
    }, wordsRef);
    return () => ctx.revert();
  }, [reduce]);
  return (
    <section className="section about-section" id="about">
      <div className="wrap">
        <p className="eyebrow">
          <span>05</span>STRATEGIST BY MIND. MAKER BY INSTINCT.
        </p>
        <div className="about-layout">
          <div className="orb-stage" ref={near.ref}>
            {near.visible && (
              <Suspense
                fallback={
                  <div className="orb-placeholder" aria-hidden="true" />
                }
              >
                <KeycapOrb
                  motionPaused={reduce}
                  rings={7}
                  scale={0.78}
                  speed={0.45}
                  reflection={false}
                  height="clamp(280px, 34vw, 450px)"
                  onKeyPress={(key) =>
                    setSkill(
                      key.label === "EDIT"
                        ? "Video editing: pacing, rhythm, and proof."
                        : key.label === "ADS"
                          ? "Creative strategy: a clear reason behind every frame."
                          : "Design craft: make the idea easier to understand.",
                    )
                  }
                  aria-label="Interactive keycap orb. Drag to rotate or focus and use the arrow keys."
                />
              </Suspense>
            )}
            <div className="orb-caption">
              <Rotate3D size={15} />
              <span className="micro">DRAG TO EXPLORE / PRESS A KEY</span>
            </div>
            <p className="skill-feedback" aria-live="polite">
              {skill}
            </p>
          </div>
          <div className="about-copy">
            <p ref={wordsRef} className="word-reveal">
              {"I understand the strategy. And I know what it takes to make it real."
                .split(" ")
                .map((word, i) => (
                  <span className="reveal-word" key={i}>
                    {word}{" "}
                  </span>
                ))}
            </p>
            <p>{data.profile.about}</p>
            <div className="skill-pills">
              {data.profile.skills.map((s) => (
                <span className="glass" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <details className="tool-details">
              <summary>
                My everyday toolkit <Plus size={15} />
              </summary>
              <p>{data.profile.tools.join(" · ")}</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
function Contact() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false),
    [copyFailed, setCopyFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(data.profile.email);
      setCopied(true);
      setCopyFailed(false);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyFailed(true);
    }
  }
  return (
    <footer className="contact-footer" id="contact">
      <div className="wrap contact-content">
        <p className="eyebrow">
          <span className="status-dot" />
          OPEN TO THE RIGHT NEXT CHALLENGE
        </p>
        <div className="contact-main">
          <h2>
            Let’s make
            <br />
            the next thing <em>work.</em>
          </h2>
          <a
            className="contact-arrow glass"
            href={mail}
            aria-label="Email Mehdi about a creative strategist role"
          >
            <ArrowUpRight />
          </a>
        </div>
        <div className="contact-links">
          <a href={mail}>
            {data.profile.email} <ArrowUpRight size={17} />
          </a>
          <button
            className="icon-button"
            aria-label="Copy email address"
            onClick={copy}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <span className="copy-status" role="status">
            {copied
              ? "Email copied"
              : copyFailed
                ? "Select the email link to contact me."
                : ""}
          </span>
          <div className="social-links">
            <a href={data.profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href={`tel:${data.profile.phone}`}>
              <Phone size={16} /> +213 564 507 370
            </a>
          </div>
        </div>
        <div className="footer-rule" />
        <div className="footer-bottom micro">
          <a href="#top">
            MEHDI ALLEM <ArrowUpRight size={13} />
          </a>
          <span>STRATEGY × CRAFT × CURIOSITY</span>
          <span>© {new Date().getFullYear()} MEHDI ALLEM</span>
        </div>
      </div>
      <div className="mountain-backdrop">
        <Suspense fallback={null}>
          <RidgelineCanvas
            motionPaused={reduce}
            height="clamp(250px, 30vw, 430px)"
            ridges={5}
            pixel={1}
            drift={0.25}
          />
        </Suspense>
      </div>
    </footer>
  );
}
export default function App() {
  const reduce = useReducedMotion();
  const [intro, setIntro] = useState(true);
  const finishRef = useRef(() => {});
  finishRef.current = () => setIntro(false);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let frame = 0;
    let previousHeight = 0;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const observer = new ResizeObserver(([entry]) => {
      const height = Math.round(entry.contentRect.height);
      if (height !== previousHeight) {
        previousHeight = height;
        refresh();
      }
    });
    const main = document.getElementById("main");
    if (main) observer.observe(main);
    let live = true;
    document.fonts.ready.then(() => {
      if (live) refresh();
    });
    refresh();
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [intro]);
  const [filter, setFilter] = useState({ brand: "All", type: "all" });
  const [active, setActive] = useState<Media | null>(null);
  const open = (item: Media) => setActive(item);
  const browse = (brand: string, type = "all") => {
    setFilter({ brand, type });
    document.getElementById("vault")?.scrollIntoView({
      behavior: reduce ? "instant" : "smooth",
      block: "start",
    });
  };
  const navigate = (direction: number) => {
    if (!active) return;
    const list = data.media.filter(
      (x) =>
        (filter.brand === "All" || x.brand === filter.brand) &&
        (filter.type === "all" || x.type === filter.type),
    );
    const base = list.some((x) => x.id === active.id) ? list : data.media;
    const i = base.findIndex((x) => x.id === active.id);
    setActive(base[(i + direction + base.length) % base.length]);
  };
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {intro && <Intro finish={finishRef.current} />}
      <div
        className={intro ? "site-content is-loading" : "site-content"}
        inert={intro ? true : undefined}
      >
        <Nav />
        <main id="main">
          <Hero />
          <TrustBar />
          <WorkFolders browse={browse} />
          <Impact />
          <Marquee open={open} />
          <Vault filter={filter} setFilter={setFilter} open={open} />
          <Parallax />
          <Process />
          <About />
        </main>
        <Contact />
      </div>
      <CreativeModal
        item={active}
        close={() => setActive(null)}
        navigate={navigate}
      />
    </>
  );
}
