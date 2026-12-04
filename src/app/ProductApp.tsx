"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Sprout,
  Menu,
  X,
  ShoppingBag,
  Search,
  MapPin,
  ShieldCheck,
  Plus,
  Minus,
  CheckCircle2,
  RotateCcw,
  Mic,
} from "lucide-react";
import {
  products,
  demoSteps,
  districts,
  geography,
  divisionOf,
  type Product,
} from "../data/fixtures";
import { Logistics } from "../components/Logistics";
import { Produce } from "../components/Art";
import { useGroupBuying } from "../components/GroupBuying";
import {
  Btn,
  Fair,
  Voice,
  Trust,
  Collective,
  Match,
  Pickup,
  Breakdown,
  Passport,
  Impact,
} from "../components/Features";
const viewPaths: Record<string, string> = {
  home: "/",
  explore: "/explore",
  market: "/marketplace",
  producer: "/seller",
  partner: "/mediator",
  admin: "/admin",
  cart: "/cart",
  groups: "/collective",
  orders: "/account/orders",
  demo: "/demo",
  match: "/match",
  impact: "/impact",
};
export default function ProductApp({
  initialView = "market",
}: {
  initialView?: string;
}) {
  const router = useRouter();
  const { reset: resetGroupBuying } = useGroupBuying();
  const [view, setView] = useState(initialView),
    [menu, setMenu] = useState(false),
    [selected, setSelected] = useState<Product | null>(null),
    [cart, setCart] = useState(0),
    [qty, setQty] = useState(2),
    [fulfill, setFulfill] = useState("collection"),
    [ordered, setOrdered] = useState(false),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState("All"),
    [maxPrice, setMaxPrice] = useState(90000),
    [location, setLocation] = useState("All Bangladesh"),
    [step, setStep] = useState(0),
    [notice, setNotice] = useState(""),
    [bangla, setBangla] = useState(false),
    [tab, setTab] = useState("Overview"),
    [demoKey, setDemoKey] = useState(0);
  const [cartProduct, setCartProduct] = useState<Product>(products[0]);
  const [division, setDivision] = useState("All divisions");
  const [storeId, setStoreId] = useState("tomato");
  function go(v: string) {
    if (v === "home" || v === "explore") {
      router.push(viewPaths[v]);
      return;
    }
    setView(v);
    setMenu(false);
    setTab("Overview");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "instant" });
    history.pushState(null, "", viewPaths[v] || `/#${v}`);
  }
  useEffect(() => {
    function syncLocation() {
      const path = window.location.pathname.replace(/\/$/, "") || "/";
      const parts = path.split("/").filter(Boolean);
      const hash = window.location.hash.slice(1);
      const entry = Object.entries(viewPaths).find(
        ([, value]) => value === path,
      );
      let next = path === "/" ? hash || "market" : entry?.[0] || "market";
      if (parts[0] === "seller") next = "producer";
      if (parts[0] === "mediator") next = "partner";
      if (parts[0] === "collective") next = "groups";
      if (parts[0] === "account") next = "orders";
      if (parts[0] === "checkout") next = "cart";
      if (parts[0] === "producer") next = "storefront";
      setView(next);
      setSelected(
        parts[0] === "product"
          ? products.find((p) => p.id === parts[1]) || null
          : null,
      );
      if (parts[0] === "producer") setStoreId(parts[1]);
      if (parts[1] === "category")
        setCategory(decodeURIComponent(parts[2] || "All"));
      const tabs: Record<string, string> = {
        listings: "Inventory",
        pricing: "Fair pricing",
        demand: "Demand",
        orders: "Orders",
        earnings: "Earnings",
        collections: "Collections",
        deliveries: "Deliveries",
      };
      setTab(
        parts[2] === "new" ? "Voice listing" : tabs[parts[1]] || "Overview",
      );
      setMenu(false);
    }
    syncLocation();
    window.addEventListener("popstate", syncLocation);
    window.addEventListener("hashchange", syncLocation);
    return () => {
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("hashchange", syncLocation);
    };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, [view]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelected(null);
        setMenu(false);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (!menu && !selected) return;
    const prior = document.activeElement as HTMLElement;
    const dialog = document.querySelector("[role=dialog]");
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function trap(e: KeyboardEvent) {
      if (e.key !== "Tab" || !dialog) return;
      const nodes = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button,input,select,textarea,[tabindex="0"]',
        ),
      );
      const first = nodes[0],
        last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", trap);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", trap);
      prior?.focus();
    };
  }, [menu, selected]);
  const reset = () => {
    setStep(0);
    setCart(0);
    setOrdered(false);
    setDemoKey(demoKey + 1);
    resetGroupBuying();
    setNotice("Demo reset. All presentation state cleared.");
  };
  const filtered = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (division === "All divisions" || divisionOf(p.origin) === division) &&
      p.price <= maxPrice &&
      (location === "All Bangladesh" || p.origin === location) &&
      `${p.name} ${p.producer}`.toLowerCase().includes(query.toLowerCase()),
  );
  function workspace() {
    const producer = view === "producer",
      partner = view === "partner";
    const tabs = producer
      ? [
          "Overview",
          "Inventory",
          "Voice listing",
          "Fair pricing",
          "Inspection",
          "Demand",
          "Orders",
          "Earnings",
        ]
      : partner
        ? [
            "Overview",
            "Collections",
            "Deliveries",
            "Inspection",
            "Customer pickup",
            "Earnings",
          ]
        : [
            "Overview",
            "Verification",
            "Suspicious listings",
            "Disputes",
            "Analytics",
          ];
    return (
      <div className="portal-layout">
        <aside>
          <span className="eyebrow">
            {producer ? "PRODUCER" : partner ? "PARTNER" : "ADMIN"} WORKSPACE
          </span>
          {tabs.map((t) => (
            <button
              key={t}
              className={tab === t ? "active" : ""}
              onClick={() => {
                setTab(t);
                const sections: Record<string, string> = {
                  Overview: "",
                  Inventory: "listings",
                  "Voice listing": "listings/new",
                  "Fair pricing": "pricing",
                  Demand: "demand",
                  Orders: "orders",
                  Earnings: "earnings",
                  Collections: "collections",
                  Deliveries: "deliveries",
                };
                if (t in sections)
                  history.pushState(
                    null,
                    "",
                    `${view === "producer" ? "/seller" : view === "partner" ? "/mediator" : "/admin"}${sections[t] ? "/" + sections[t] : ""}`,
                  );
                setNotice("");
              }}
            >
              {t}
            </button>
          ))}
          <p className="fine">
            Fictional account
            <br />
            {producer
              ? "Rahima Begum"
              : partner
                ? "Dhanmondi District Mediator"
                : "Demo administrator"}
            <br />
            No sign-in required
          </p>
        </aside>
        <div className="portal-content">
          <div className="section-head">
            <div>
              <span className="eyebrow">YOUR HARVEST, YOUR OPPORTUNITY</span>
              <h2>
                {bangla && producer
                  ? "স্বাগতম, রহিমা।"
                  : producer
                    ? "A good day to grow."
                    : partner
                      ? "Every handoff matters."
                      : "A clearer marketplace."}
              </h2>
            </div>
            {producer && (
              <button
                className="btn-outline"
                onClick={() => setBangla(!bangla)}
              >
                {bangla ? "English" : "বাংলা"}
              </button>
            )}
          </div>
          <p className="fine">
            Illustrative workspace · all records, verification, analytics and
            earnings are fictional.
          </p>
          {partner &&
          ["Collections", "Deliveries", "Earnings"].includes(tab) ? (
            <Logistics mode={tab} />
          ) : tab === "Voice listing" ? (
            <Voice onBrowseGroups={() => go("groups")} />
          ) : tab === "Fair pricing" ? (
            <Fair />
          ) : tab === "Inspection" ? (
            <Trust />
          ) : tab === "Demand" ? (
            <Collective />
          ) : tab === "Analytics" ? (
            <Impact />
          ) : tab === "Customer pickup" ? (
            <>
              <Passport />
              <Btn
                onClick={() =>
                  setNotice("Pickup confirmed in the local demo only.")
                }
              >
                Confirm example customer pickup
              </Btn>
            </>
          ) : tab === "Verification" ? (
            <>
              <h3>Separate evidence. Clear decisions.</h3>
              {[
                "Identity: example record reviewed",
                "Producer status: fictional farm confirmed",
                "Batch KB-TOM-001: approved sample",
              ].map((t) => (
                <div className="table-row" key={t}>
                  <span>{t}</span>
                  <button
                    className="btn-outline"
                    onClick={() => setNotice(`${t} — demo review recorded.`)}
                  >
                    Review example
                  </button>
                </div>
              ))}
            </>
          ) : tab === "Suspicious listings" ? (
            <>
              <h3>Manual review queue</h3>
              <div className="alert">
                Duplicate-image warning · KB-FLAG-002 · illustrative
              </div>
              <Trust />
              <Btn
                onClick={() =>
                  setNotice("Suspicious example held for manual review.")
                }
              >
                Hold example listing
              </Btn>
            </>
          ) : tab === "Disputes" ? (
            <>
              <h3>Damaged-product complaint</h3>
              <p>
                Fictional order KB-ORDER-001 · 0.5 kg bruised tomatoes · Buyer
                asks for review.
              </p>
              <textarea
                aria-label="Resolution notes"
                placeholder="Add a demo resolution note"
              />
              <Btn
                onClick={() =>
                  setNotice(
                    "Illustrative resolution saved locally; no refund processed.",
                  )
                }
              >
                Record simulated resolution
              </Btn>
            </>
          ) : (
            <>
              <div className="metric-row">
                {(producer
                  ? [
                      ["৳4,000", "Potential tomato proceeds"],
                      ["100 kg", "Sample inventory"],
                      ["3", "Example orders"],
                    ]
                  : partner
                    ? [
                        ["৳160", "Illustrative service earnings"],
                        ["2", "Example shipments"],
                        ["12", "Collection requests"],
                      ]
                    : [
                        [String(products.length), "Sample product listings"],
                        ["3", "Verification examples"],
                        ["1", "Manual review case"],
                      ]
                ).map(([n, l]) => (
                  <div key={l}>
                    <small>{l}</small>
                    <strong>{n}</strong>
                    <span>Illustrative data</span>
                  </div>
                ))}
              </div>
              <div className="panel">
                <div className="section-head">
                  <h3>
                    {tab === "Earnings"
                      ? "Transparent earnings"
                      : tab === "Inventory"
                        ? "Your sample inventory"
                        : tab === "Orders"
                          ? "Incoming example orders"
                          : tab === "Shipments"
                            ? "Incoming shipments"
                            : "Today, at a glance"}
                  </h3>
                  <span className="pill">KB-TOM-001</span>
                </div>
                <div className="table-row">
                  <Produce />
                  <div>
                    <b>Fresh field tomatoes</b>
                    <p>
                      Rahima Begum · Narsingdi
                      <br />
                      100 kg · ৳40/kg · Approved example batch
                    </p>
                  </div>
                  <button
                    className="btn-outline"
                    onClick={() => setSelected(products[0])}
                  >
                    View batch
                  </button>
                </div>
                {tab === "Earnings" ? (
                  <div className="table-row">
                    <span>
                      Producer ৳4,000 · Platform ৳200 · Partner services
                      separately disclosed
                    </span>
                    <b>No hidden resale markup</b>
                  </div>
                ) : (
                  <>
                    <div className="table-row">
                      <span>
                        Mediator collection followed by individual home delivery
                      </span>
                      <span>10 Dec · 4–7 PM · fictional schedule</span>
                      <button
                        className="text-link"
                        onClick={() =>
                          setNotice(
                            "Illustrative collection scheduled. No message was sent.",
                          )
                        }
                      >
                        Schedule
                      </button>
                    </div>
                    <div className="table-row">
                      <label>
                        Example weight (kg)
                        <input type="number" min="0" defaultValue="100" />
                      </label>
                      <button
                        className="btn-outline"
                        onClick={() =>
                          setNotice("Example weight recorded locally.")
                        }
                      >
                        Record weighing
                      </button>
                    </div>
                  </>
                )}
              </div>
              {producer ? (
                <div className="portal-callout">
                  <Mic />
                  <div>
                    <h3>আপনার কণ্ঠেই শুরু হোক।</h3>
                    <p>
                      List your harvest with the Bangla voice demonstration.
                    </p>
                  </div>
                  <Btn onClick={() => setTab("Voice listing")}>
                    Try voice listing
                  </Btn>
                </div>
              ) : (
                <Trust />
              )}
            </>
          )}
        </div>
      </div>
    );
  }
  const demos = [
    <div key="meet">
      <Produce />
      <h3>Meet Rahima Begum.</h3>
      <p>
        A fictional producer in Narsingdi, ready to offer 100 kg of tomatoes
        directly to her community.
      </p>
      <Btn onClick={() => setStep(1)}>Start with her voice</Btn>
    </div>,
    <Voice key="voice" />,
    <div key="review">
      <h3>The listing, ready for her review.</h3>
      <p>Tomatoes · 100 kg · Narsingdi · KB-TOM-001</p>
      <Voice />
    </div>,
    <Fair key="fair" />,
    <div key="choose">
      <Fair />
      <Btn
        onClick={() =>
          setNotice(
            "Rahima chose the scenario price of ৳40/kg. She retains final control.",
          )
        }
      >
        Choose ৳40/kg for this scenario
      </Btn>
    </div>,
    <Trust key="trust" />,
    <div key="approved">
      <Passport />
      <Btn
        onClick={() =>
          setNotice(
            "Approved example batch shown in marketplace fixtures. Nothing published.",
          )
        }
      >
        Show approved example batch
      </Btn>
    </div>,
    <Match key="match" />,
    <Collective key="group" />,
    <Pickup key="pickup" value={fulfill} onChange={setFulfill} />,
    <div key="checkout">
      <Pickup value={fulfill} onChange={setFulfill} />
      <Breakdown qty={2} fulfill={fulfill} />
      <Btn
        onClick={() => {
          setCart(2);
          setOrdered(true);
          setNotice("Demo order KB-ORDER-001 confirmed. No payment collected.");
        }}
      >
        Confirm simulated order · 2 kg
      </Btn>
    </div>,
    <div key="partner">
      <h3>Dhanmondi District Mediator</h3>
      <p>
        Partner receives KB-TOM-001, weighs the shipment and checks visible
        quality. Service earnings are disclosed separately from Rahima’s selling
        price.
      </p>
      <Passport />
      <Btn
        onClick={() => setNotice("Example partner handoff recorded locally.")}
      >
        Confirm example handoff
      </Btn>
    </div>,
    <Passport key="passport" />,
    <Impact key="impact" />,
  ];
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="header">
        <button
          className="brand"
          onClick={() => go("home")}
          aria-label="Khamar bhAi home"
        >
          <span className="brand-mark">
            <Sprout size={25} />
          </span>
          <span>
            khamar <b>bhAi</b>
            <small>FROM FARM TO FAMILY, FAIRLY.</small>
          </span>
        </button>
        <nav>
          <button onClick={() => go("explore")}>Visit Marketplace</button>
          <button onClick={() => router.push("/#innovation")}>
            The bhAi way
          </button>
          <button onClick={() => go("producer")}>For producers</button>
        </nav>
        <div className="header-actions">
          <button
            className="language"
            onClick={() => {
              setBangla(!bangla);
              if (view !== "producer") go("producer");
            }}
          >
            {bangla ? "EN" : "বাংলা"}
          </button>
          <button
            className="cart-icon"
            aria-label={`Open cart, ${cart} units`}
            onClick={() => go("cart")}
          >
            <ShoppingBag size={19} />
            {cart > 0 && <i>{cart}</i>}
          </button>
          <button className="demo-button" onClick={() => go("demo")}>
            Explore the demo
          </button>
          <button
            className="menu-button"
            aria-label="Open navigation menu"
            onClick={() => setMenu(true)}
          >
            <Menu />
          </button>
        </div>
      </header>
      {menu && (
        <div
          className="menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
        >
          <button
            className="close"
            autoFocus
            aria-label="Close menu"
            onClick={() => setMenu(false)}
          >
            <X />
          </button>
          <span className="eyebrow">A FAIRER WAY FORWARD</span>
          {[
            ["home", "Our story"],
            ["market", "Marketplace"],
            ["producer", "Producer portal"],
            ["partner", "District mediators"],
            ["admin", "Administration"],
            ["demo", "Guided judge demo"],
          ].map(([id, label]) => (
            <button key={id} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
      <main id="main" key={view}>
        <div className="application">
          <div className="simulation-banner">
            <span>
              <i /> INTERACTIVE FRONTEND PROTOTYPE
            </span>
            <span>Fictional data · Simulated AI · No real transactions</span>
          </div>
          {["producer", "partner", "admin"].includes(view) ? (
            workspace()
          ) : view === "demo" ? (
            <div className="demo-layout" key={demoKey}>
              <aside>
                <span className="eyebrow">THE FULL HARVEST JOURNEY</span>
                <h3>
                  From one voice
                  <br />
                  to many tables.
                </h3>
                {demoSteps.map((s, i) => (
                  <button
                    key={s}
                    className={step === i ? "active" : ""}
                    onClick={() => setStep(i)}
                  >
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {s}
                    {i < step && <CheckCircle2 size={14} />}
                  </button>
                ))}
                <button onClick={reset}>
                  <RotateCcw size={16} /> Reset demo
                </button>
              </aside>
              <div className="demo-content">
                <div className="section-head">
                  <span className="eyebrow">
                    STEP {String(step + 1).padStart(2, "0")} / 14
                  </span>
                  <span className="pill">GUIDED JUDGE DEMO</span>
                </div>
                <h2>{demoSteps[step]}</h2>
                <p className="fine">
                  Rahima Begum · 100 kg tomatoes · Narsingdi · KB-TOM-001
                </p>
                <div className="demo-stage">{demos[step]}</div>
                <div className="demo-controls">
                  <button
                    className="btn-outline"
                    disabled={step === 0}
                    onClick={() => setStep(step - 1)}
                  >
                    Previous
                  </button>
                  <span>{step + 1} of 14</span>
                  <Btn
                    onClick={() =>
                      step < 13 ? setStep(step + 1) : go("market")
                    }
                  >
                    {step === 13 ? "Explore marketplace" : "Next chapter"}
                  </Btn>
                </div>
              </div>
            </div>
          ) : view === "storefront" ? (
            <section className="market-page">
              {products
                .filter((p) => p.id === storeId)
                .map((p) => (
                  <div key={p.id}>
                    <span className="eyebrow">
                      PRODUCER STOREFRONT · FICTIONAL PROFILE
                    </span>
                    <h1>{p.producer}</h1>
                    <p>
                      <MapPin size={16} /> {p.origin}, Bangladesh · {p.category}
                    </p>
                    <div className="store-layout">
                      <div className="panel">
                        <Produce type={p.type} />
                        <h2>{p.name}</h2>
                        <p>
                          ৳{p.price}/{p.unit} · {p.stock} {p.unit} illustrative
                          stock
                        </p>
                        <Btn onClick={() => setSelected(p)}>
                          View product and evidence
                        </Btn>
                      </div>
                      <div className="panel">
                        <h3>A person behind every harvest.</h3>
                        <p>
                          This fictional storefront demonstrates direct producer
                          ownership. The producer determines the listing price;
                          mediators provide logistics without reselling the
                          harvest.
                        </p>
                        <h4>Separate evidence records</h4>
                        <p>
                          Identity: illustrative review
                          <br />
                          Producer status: illustrative farm review
                          <br />
                          Batch: {p.batch}
                          <br />
                          Laboratory status: no laboratory testing represented
                        </p>
                        <p>
                          Visible appearance cannot establish chemical or
                          microbial safety.
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
            </section>
          ) : view === "market" ? (
            <section className="market-page buyer-market">
              <div className="market-intro">
                <h2>
                  Good food. <em>Closer to home.</em>
                </h2>
              </div>
              <div className="market-collective">
                <Collective
                  onBrowseGroups={() => go("groups")}
                  onShopIndividually={() => {
                    const catalogue =
                      document.getElementById("shop-individually");
                    catalogue?.focus({ preventScroll: true });
                    catalogue?.scrollIntoView({ behavior: "instant" });
                  }}
                />
              </div>
              <div className="section-head market-catalogue-head">
                <h3 id="shop-individually" tabIndex={-1}>
                  Shop individually
                </h3>
                <label className="location">
                  <MapPin size={17} />
                  <select
                    aria-label="Filter by origin"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  >
                    {["All Bangladesh", ...districts].map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="fine">
                Illustrative catalogue across all 8 divisions. Nationwide
                discovery does not guarantee delivery. Only the tomato route
                from Narsingdi to Dhaka has a demonstrated delivery option;
                other products show pickup previews.
              </p>
              <label className="division-filter">
                Division{" "}
                <select
                  aria-label="Filter by division"
                  value={division}
                  onChange={(e) => {
                    setDivision(e.target.value);
                    setLocation("All Bangladesh");
                  }}
                >
                  {["All divisions", ...Object.keys(geography)].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
              <div className="market-tools">
                <label className="search">
                  <Search size={20} />
                  <input
                    aria-label="Search products or producers"
                    placeholder="Search the harvest…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <button className="btn-outline" onClick={() => go("match")}>
                  <Sprout size={17} /> Find a producer
                </button>
                <label className="price-filter">
                  Max ৳{maxPrice}
                  <input
                    aria-label="Maximum product price"
                    type="range"
                    min="40"
                    max="90000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                  />
                </label>
              </div>
              <div className="category-tabs">
                {[
                  "All",
                  "Agriculture",
                  "Poultry",
                  "Fisheries",
                  "Dairy",
                  "Livestock",
                ].map((c) => (
                  <button
                    className={category === c ? "active" : ""}
                    key={c}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="product-grid">
                {filtered.map((p) => (
                  <button
                    className="product-card"
                    key={p.id}
                    onClick={() => {
                      setSelected(p);
                      history.pushState(null, "", `/product/${p.id}`);
                      setQty(2);
                    }}
                  >
                    <div className="product-image">
                      <span className="pill">
                        {p.id === "tomato"
                          ? "GROUP BUY AVAILABLE"
                          : p.category.toUpperCase()}
                      </span>
                      <Produce type={p.type} />
                      <span className="product-plus">
                        <Plus size={18} />
                      </span>
                    </div>
                    <div className="product-meta">
                      <span>
                        <MapPin size={12} /> {p.origin} · {divisionOf(p.origin)}
                      </span>
                      <ShieldCheck size={15} />
                    </div>
                    <h3>{p.name}</h3>
                    <p>{p.producer} · Fictional producer</p>
                    <div className="product-bottom">
                      <b>
                        ৳{p.price}
                        <small> / {p.unit}</small>
                      </b>
                      <span>
                        {p.stock} {p.unit} sample stock
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              {!filtered.length && (
                <div className="empty">
                  <Search />
                  <h3>No harvest matches these filters.</h3>
                  <button
                    className="btn-outline"
                    onClick={() => {
                      setQuery("");
                      setCategory("All");
                      setDivision("All divisions");
                      setMaxPrice(90000);
                      setLocation("All Bangladesh");
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
              <div className="market-note">
                <Sprout />
                <p>
                  Every product here is fictional. Prices, stock, producer
                  verification and inspection records are illustrative.
                </p>
              </div>
            </section>
          ) : view === "cart" ? (
            <section className="market-page">
              <span className="eyebrow">
                YOUR BASKET / TRANSPARENT BY DESIGN
              </span>
              <h2>
                {ordered
                  ? "A fairer journey begins."
                  : "A little closer to home."}
              </h2>
              {ordered ? (
                <div className="panel">
                  <CheckCircle2 size={42} />
                  <h3>Simulated order confirmed.</h3>
                  <p>
                    KB-ORDER-001 · No payment collected. Nothing sent to a
                    producer.
                  </p>
                  <div className="order-confirmation-actions">
                    <Btn onClick={() => go("orders")}>View example order</Btn>
                    <button
                      className="btn-outline"
                      type="button"
                      onClick={() => {
                        setOrdered(false);
                        setCart(0);
                        go("market");
                      }}
                    >
                      Start another example
                    </button>
                  </div>
                </div>
              ) : cart === 0 ? (
                <div className="empty">
                  <ShoppingBag />
                  <h3>Your basket is waiting for a harvest.</h3>
                  <Btn onClick={() => go("market")}>Explore marketplace</Btn>
                </div>
              ) : (
                <div className="checkout-grid">
                  <div>
                    <div className="basket-item">
                      <Produce type={cartProduct.type} />
                      <div>
                        <h3>{cartProduct.name}</h3>
                        <p>
                          {cartProduct.producer} · {cartProduct.batch} · ৳
                          {cartProduct.price}/{cartProduct.unit}
                        </p>
                        <div className="quantity">
                          <button
                            aria-label="Decrease cart quantity"
                            onClick={() => setCart(Math.max(0, cart - 1))}
                          >
                            <Minus size={16} />
                          </button>
                          <b>
                            {cart} {cartProduct.unit}
                          </b>
                          <button
                            aria-label="Increase cart quantity"
                            onClick={() =>
                              setCart(Math.min(cartProduct.stock, cart + 1))
                            }
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <Pickup
                      value={fulfill}
                      onChange={setFulfill}
                      pickupOnly={cartProduct.id !== "tomato"}
                    />
                    {cartProduct.id !== "tomato" && (
                      <p className="fine">
                        Delivery coverage unavailable in this example. Direct
                        pickup at the fictional producer farm in{" "}
                        {cartProduct.origin}, 8–11 AM. No real address or
                        booking.
                      </p>
                    )}
                  </div>
                  <div>
                    <Breakdown
                      qty={cart}
                      fulfill={fulfill}
                      price={cartProduct.price}
                    />
                    <Btn onClick={() => setOrdered(true)}>
                      Confirm simulated order
                    </Btn>
                    <p className="fine">
                      No address, payment or personal information required.
                    </p>
                  </div>
                </div>
              )}
            </section>
          ) : view === "groups" ? (
            <section className="market-page">
              <span className="eyebrow">COLLECTIVE COMMERCE</span>
              <h2>
                Many homes.
                <br />
                One shared harvest.
              </h2>
              <Collective />
              <div className="panel">
                <h3>Ask for your neighborhood.</h3>
                <label>
                  Example request
                  <input placeholder="e.g. 20 kg of rice in Mirpur" />
                </label>
                <Btn
                  onClick={() =>
                    setNotice(
                      "Request preview created locally. No demand submitted.",
                    )
                  }
                >
                  Create request preview
                </Btn>
                <p className="fine">
                  Other fictional states: Mirpur rice · confirmed, 100/100 kg.
                  Uttara eggs · expired, 24/100 packs.
                </p>
              </div>
            </section>
          ) : view === "match" ? (
            <section className="market-page">
              <Match />
            </section>
          ) : view === "impact" ? (
            <section className="market-page">
              <Impact />
            </section>
          ) : (
            <section className="market-page">
              <span className="eyebrow">YOUR EXAMPLE ORDERS</span>
              <h2>A harvest you can follow.</h2>
              <div className="panel">
                <h3>
                  KB-ORDER-001 · {ordered ? "Demo confirmed" : "Example order"}
                </h3>
                <p>
                  {cart || 2} kg tomatoes · {fulfill} · KB-TOM-001
                </p>
                <div className="tracking">
                  {[
                    "Producer confirmed",
                    "Batch inspected",
                    "At collection hub",
                    "Ready for pickup",
                  ].map((s) => (
                    <span key={s}>
                      <CheckCircle2 size={18} />
                      {s}
                    </span>
                  ))}
                </div>
                <Passport />
                <label>
                  Example review
                  <textarea placeholder="Share a fictional review" />
                </label>
                <Btn onClick={() => setNotice("Example review saved locally.")}>
                  Save demo review
                </Btn>
                <label>
                  Report visible damage
                  <textarea placeholder="Describe example damage" />
                </label>
                <Btn
                  onClick={() =>
                    setNotice(
                      "Example complaint preview created for manual review.",
                    )
                  }
                >
                  Preview complaint
                </Btn>
              </div>
            </section>
          )}
        </div>
      </main>
      <footer>
        <div className="footer-top">
          <button className="brand" onClick={() => go("home")}>
            <Sprout />
            <span>
              khamar <b>bhAi</b>
              <small>FROM FARM TO FAMILY, FAIRLY.</small>
            </span>
          </button>
          <p>
            Rooted in Bangladesh.
            <br />
            Built around people.
          </p>
          <div>
            {[
              ["market", "Marketplace"],
              ["producer", "Producers"],
              ["partner", "Partners"],
              ["admin", "Administration"],
              ["orders", "Orders"],
              ["impact", "Impact"],
            ].map(([v, l]) => (
              <button key={v} onClick={() => go(v)}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Khamar bhAi · Aethermind preliminary prototype</span>
          <span>All data and AI demonstrations are illustrative.</span>
        </div>
      </footer>
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <section
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} details`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              autoFocus
              className="close"
              aria-label="Close product details"
              onClick={() => setSelected(null)}
            >
              <X />
            </button>
            <div className="modal-product">
              <Produce type={selected.type} />
              <div>
                <span className="eyebrow">
                  {selected.origin} / FICTIONAL PRODUCER
                </span>
                <h2>{selected.name}</h2>
                <p>
                  {selected.producer} · {selected.stock} {selected.unit} sample
                  stock
                </p>
                <b className="modal-price">
                  ৳{selected.price}
                  <small> / {selected.unit}</small>
                </b>
                <button
                  className="text-link"
                  onClick={() => {
                    setStoreId(selected.id);
                    setSelected(null);
                    setView("storefront");
                    history.pushState(null, "", `/producer/${selected.id}`);
                    window.scrollTo(0, 0);
                  }}
                >
                  Visit {selected.producer}’s storefront
                </button>
                <p>Illustrative harvest date: 8 Dec 2026.</p>
                <p className="fine">
                  {selected.id === "tomato"
                    ? "5 kg: individual delivery ৳310 · collective home delivery ৳265 · producer pickup ৳210. All totals include a 5% platform fee."
                    : `Pickup preview only: 1 ${selected.unit} costs ৳${(selected.price * 1.05).toFixed(2)}, including a 5% platform fee. No delivery coverage represented.`}
                </p>
                {selected.stock > 0 ? (
                  <>
                    <div className="quantity">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => setQty(Math.max(1, qty - 1))}
                      >
                        <Minus size={16} />
                      </button>
                      <b>
                        {qty} {selected.unit}
                      </b>
                      <button
                        aria-label="Increase quantity"
                        onClick={() =>
                          setQty(Math.min(selected.stock, qty + 1))
                        }
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <Btn
                      onClick={() => {
                        setCart(
                          Math.min(
                            selected.stock,
                            (cartProduct.id === selected.id ? cart : 0) + qty,
                          ),
                        );
                        setCartProduct(selected);
                        setFulfill(
                          selected.id === "tomato" ? "collection" : "direct",
                        );
                        setSelected(null);
                        setNotice(
                          `${qty} ${selected.unit} ${selected.name} added to the demo basket. This single-producer preview replaces a different product already in the basket.`,
                        );
                      }}
                    >
                      Add to demo basket · ৳{qty * selected.price}
                    </Btn>
                  </>
                ) : (
                  <p className="alert">
                    Catalogue sample. The complete transaction demonstration
                    follows tomatoes.
                  </p>
                )}
              </div>
            </div>
            {selected.id === "tomato" ? (
              <>
                <Fair />
                <Trust />
                <Pickup />
                <Passport />
              </>
            ) : (
              <>
                <p>
                  Illustrative profile: {selected.producer}, {selected.category}{" "}
                  producer in {selected.origin}. Identity, producer status and
                  batch inspection are separate fictional evidence records.
                </p>
                <button
                  className="btn-outline"
                  onClick={() => setSelected(products[0])}
                >
                  Explore complete tomato evidence
                </button>
              </>
            )}
          </section>
        </div>
      )}
      {notice && (
        <div className="toast" role="status">
          <CheckCircle2 size={19} />
          <span>{notice}</span>
          <button
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            <X size={17} />
          </button>
        </div>
      )}
    </>
  );
}
