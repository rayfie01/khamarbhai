"use client";
import { useState, useEffect, useRef } from "react";
import { Mic, MapPin, CheckCircle2, AlertTriangle, Truck } from "lucide-react";
import { Produce } from "./Art";
import {
  groupStatus,
  isBuyerQuantityValid,
  localDeadline,
  maxBuyerQuantity,
  quantityText,
  reservedQuantity,
  useGroupBuying,
} from "./GroupBuying";
export function Btn({
  children,
  onClick,
  light = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  light?: boolean;
}) {
  return (
    <button className={`btn ${light ? "light" : ""}`} onClick={onClick}>
      {children}
    </button>
  );
}
export function Fair() {
  return (
    <div className="fair">
      <span className="eyebrow">bhAi FAIRPRICE · SIMULATED ANALYSIS</span>
      <h3>
        A fair price.
        <br />
        With nothing hidden.
      </h3>
      <div className="price-chart">
        {[
          ["Wholesale", 28],
          ["Producer choice", 40],
          ["Retail example", 65],
        ].map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <i style={{ width: `${(Number(value) / 65) * 100}%` }} />
            <b>৳{value}</b>
          </div>
        ))}
      </div>
      <p>
        Illustrative recommendation: <b>৳38–44/kg</b>. Based on fictional
        wholesale, retail and fulfillment comparisons. The producer retains
        final control.
      </p>
      <div
        className="history-chart"
        aria-label="Illustrative four week price history: 36, 42, 39, 40 taka per kg"
      >
        <svg viewBox="0 0 440 100">
          <path
            d="M0 80L140 22 290 50 440 40"
            fill="none"
            stroke="#174d32"
            strokeWidth="3"
          />
        </svg>
        <span>Week 1 · ৳36</span>
        <span>W2 · ৳42</span>
        <span>W3 · ৳39</span>
        <span>W4 · ৳40</span>
      </div>
      <p>
        5 kg comparison: producer ৳200 + 5% platform fee ৳10. Individual home
        delivery ৳310; collective home delivery ৳265; direct pickup ৳210.
        Illustrative retail ৳325. Pickup excludes personal travel. Delivery
        coverage must be confirmed.
      </p>
      <div className="mini-stats">
        <b>
          ৳45 <small>5 kg: group savings vs individual delivery</small>
        </b>
        <b>
          ৳12/kg <small>Producer gain vs example wholesale</small>
        </b>
      </div>
    </div>
  );
}
export function Voice({
  onBrowseGroups,
}: { onBrowseGroups?: () => void } = {}) {
  const { publish } = useGroupBuying();
  const [groupBuying, setGroupBuying] = useState(false);
  const [minimum, setMinimum] = useState("");
  const [minimumPerBuyer, setMinimumPerBuyer] = useState("5");
  const [deadline, setDeadline] = useState("");
  const [listingError, setListingError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const [title, setTitle] = useState("Fresh field tomatoes");
  const [quantity, setQuantity] = useState(100);
  const [origin, setOrigin] = useState("Narsingdi");
  const [state, setState] = useState(0),
    [price, setPrice] = useState(40),
    [confirmed, setConfirmed] = useState(false);
  function confirmListing() {
    setListingError("");
    if (
      !title.trim() ||
      !origin.trim() ||
      !Number.isFinite(quantity) ||
      quantity <= 0 ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      setListingError(
        "Enter a product name, origin, positive quantity, and positive price.",
      );
      return;
    }
    if (groupBuying) {
      const threshold = Number(minimum);
      const orderMinimum = Number(minimumPerBuyer);
      const closesAt = Date.parse(`${deadline}+06:00`);
      if (
        !Number.isFinite(threshold) ||
        threshold <= 0 ||
        threshold > quantity
      ) {
        setListingError(
          "The group minimum must be positive and no higher than the available quantity.",
        );
        return;
      }
      if (
        !Number.isFinite(orderMinimum) ||
        orderMinimum <= 0 ||
        orderMinimum > quantity
      ) {
        setListingError(
          "The minimum per buyer must be positive and no higher than the available quantity.",
        );
        return;
      }
      if (!Number.isFinite(closesAt) || closesAt <= Date.now()) {
        setListingError("Choose a future deadline in Bangladesh time.");
        return;
      }
      publish({
        product: title.trim(),
        origin: origin.trim(),
        price,
        capacity: quantity,
        minimum: threshold,
        minimumPerBuyer: orderMinimum,
        deadline: closesAt,
      });
    }
    setConfirmed(true);
  }

  return (
    <div className="voice-box">
      <span className="pill">SIMULATED · NO RECORDING</span>
      <h3>
        Speak naturally.
        <br />
        Start selling.
      </h3>
      <p lang="bn">“আমার কাছে ১০০ কেজি টমেটো আছে। প্রতি কেজি ৪০ টাকা।”</p>
      <button
        className={`mic ${state === 1 ? "listening" : ""}`}
        aria-label="Simulate Bangla voice listing"
        onClick={() => {
          setState(1);
          setConfirmed(false);
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => setState(2), 1800);
        }}
      >
        <Mic />
      </button>
      <p aria-live="polite">
        {state === 0
          ? "Tap to play the Bangla listing demo"
          : state === 1
            ? "Simulating transcription…"
            : "Predefined transcription ready"}
      </p>
      <button
        className="btn-outline"
        onClick={() => {
          setState(2);
          setConfirmed(false);
        }}
      >
        Create listing manually
      </button>
      {state === 1 && (
        <div className="wave">
          {Array.from({ length: 20 }, (_, i) => (
            <i key={i} style={{ animationDelay: `${i * 60}ms` }} />
          ))}
        </div>
      )}
      {state === 2 && (
        <div className="listing-preview">
          <h4>Review your listing</h4>
          <label>
            Product name
            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setConfirmed(false);
              }}
            />
          </label>
          <label>
            Available quantity (kg)
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => {
                setQuantity(Math.max(1, Number(e.target.value)));
                setConfirmed(false);
              }}
            />
          </label>
          <label>
            Origin district
            <input
              value={origin}
              onChange={(e) => {
                setOrigin(e.target.value);
                setConfirmed(false);
              }}
            />
          </label>
          <p>Sample image · AI-assisted SVG illustration</p>
          <Produce />
          <p>Narsingdi · Rahima Begum · KB-TOM-001</p>
          <label>
            Your selling price (৳/kg)
            <input
              type="number"
              min="1"
              value={price}
              onChange={(e) => {
                setPrice(Math.max(1, Number(e.target.value)));
                setConfirmed(false);
              }}
            />
          </label>
          <p>Illustrative recommended range: ৳38–44/kg. You decide.</p>
          <fieldset className="listing-group-settings">
            <legend>Group buying</legend>
            <label className="listing-group-toggle">
              <input
                type="checkbox"
                checked={groupBuying}
                onChange={(e) => {
                  setGroupBuying(e.target.checked);
                  setConfirmed(false);
                  setListingError("");
                }}
              />
              Offer group buying
            </label>
            {groupBuying && (
              <>
                <p>
                  The available quantity above is your maximum batch size.
                  Buyers choose how much to reserve.
                </p>
                <label>
                  Minimum quantity to confirm (kg)
                  <input
                    type="number"
                    min="0"
                    max={quantity}
                    step="any"
                    value={minimum}
                    onChange={(e) => {
                      setMinimum(e.target.value);
                      setConfirmed(false);
                      setListingError("");
                    }}
                  />
                </label>
                <label>
                  Minimum per buyer (kg)
                  <input
                    type="number"
                    min="0"
                    max={quantity}
                    step="any"
                    value={minimumPerBuyer}
                    onChange={(e) => {
                      setMinimumPerBuyer(e.target.value);
                      setConfirmed(false);
                      setListingError("");
                    }}
                  />
                </label>
                <label>
                  Group deadline (Bangladesh time)
                  <input
                    type="datetime-local"
                    value={deadline}
                    onChange={(e) => {
                      setDeadline(e.target.value);
                      setConfirmed(false);
                      setListingError("");
                    }}
                  />
                </label>
              </>
            )}
          </fieldset>
          <Trust />
          <Fair />
          <div className="collective-actions">
            <button
              className="btn"
              type="button"
              disabled={confirmed}
              onClick={confirmListing}
            >
              {confirmed ? "Preview confirmed" : "Confirm listing preview"}
            </button>
            {confirmed && groupBuying && onBrowseGroups && (
              <button
                className="btn-outline"
                type="button"
                onClick={onBrowseGroups}
              >
                View group offers
              </button>
            )}
          </div>
          {listingError && <p role="alert">{listingError}</p>}
          {confirmed && (
            <p role="status">
              Confirmed locally: {title} · {quantity} kg · {origin} · ৳{price}
              /kg.{" "}
              {groupBuying
                ? "Your illustrative group offer now appears in this preview."
                : "Nothing was published."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
export function Trust() {
  const [screen, setScreen] = useState(false);
  return (
    <div>
      <span className="eyebrow">bhAi TRUST · ILLUSTRATIVE INSPECTION</span>
      <h3>Evidence, before promises.</h3>
      <div className="inspection">
        <Produce />
        <div className="box good">Normal example</div>
        {screen && (
          <>
            <ellipse className="bruise" />
            <div className="box defect">Visible bruise · manual review</div>
          </>
        )}
      </div>
      <Btn onClick={() => setScreen(!screen)}>
        {screen ? "Hide screening overlay" : "Run simulated visual screening"}
      </Btn>
      <p className="fine">
        Visible quality screening is not food-safety certification. Photos
        cannot identify invisible chemical or microbial contamination.
      </p>
      {screen && (
        <div className="alert">
          <AlertTriangle size={18} /> Damaged example flagged. Manual review
          required; the approved marketplace batch is separate.
        </div>
      )}
    </div>
  );
}
type CollectiveActions = {
  onShopIndividually?: () => void;
  onBrowseGroups?: () => void;
};

export function Collective({
  onShopIndividually,
  onBrowseGroups,
}: CollectiveActions) {
  const { offers } = useGroupBuying();
  return (
    <div className="collective-list">
      {offers.map((offer, index) => (
        <CollectiveOffer
          key={offer.id}
          offer={offer}
          onShopIndividually={index === 0 ? onShopIndividually : undefined}
          onBrowseGroups={index === 0 ? onBrowseGroups : undefined}
        />
      ))}
    </div>
  );
}

const offerMoney = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2 });

function CollectiveOffer({
  offer,
  onShopIndividually,
  onBrowseGroups,
}: CollectiveActions & {
  offer: ReturnType<typeof useGroupBuying>["offers"][number];
}) {
  const { now, reserve, closeForDemo } = useGroupBuying();
  const available = maxBuyerQuantity(offer);
  const [amount, setAmount] = useState(() =>
    String(offer.reservation || offer.minimumPerBuyer),
  );
  const quantity = Number(amount);
  const reserved = reservedQuantity(offer);
  const status = groupStatus(offer, now);
  const open = status === "open";
  const featured = offer.id === "dhanmondi-tomatoes";
  const validQuantity = isBuyerQuantityValid(offer, quantity);
  const pricedQuantity = open ? quantity : offer.reservation;
  const showEstimate = open
    ? validQuantity
    : offer.reservation > 0 && status === "confirmed";
  const { base, fee, transport, partner, total } = getOrderCosts(
    pricedQuantity,
    "collection",
    offer.price,
  );
  const individual = getOrderCosts(
    pricedQuantity,
    "delivery",
    offer.price,
  ).total;
  const atMinimum = reserved >= offer.minimum;

  return (
    <article
      className={`collective${featured ? "" : " collective-announcement"}`}
    >
      <div className="collective-offer">
        <span className="eyebrow">Illustrative group offer</span>
        <h3>
          {featured ? "Buy tomatoes together in Dhanmondi" : offer.product}
        </h3>
        <p className="collective-byline">
          {featured
            ? "Rahima Begum · Narsingdi"
            : `Farmer announcement · ${offer.origin}`}{" "}
          · ৳{offerMoney.format(offer.price)}/kg
        </p>
        <p className="collective-deadline">
          <strong>Closes</strong> {localDeadline.format(offer.deadline)}{" "}
          Bangladesh time
        </p>
        <div className="progress" aria-hidden="true">
          <i style={{ width: `${(reserved / offer.capacity) * 100}%` }} />
          <span
            className="collective-threshold"
            style={{ left: `${(offer.minimum / offer.capacity) * 100}%` }}
          />
        </div>
        <div className="collective-status" aria-live="polite">
          <div>
            <strong>
              {quantityText.format(reserved)} of{" "}
              {quantityText.format(offer.capacity)} kg reserved
            </strong>
            {" · "}
            {offer.otherHouseholds + Number(offer.reservation > 0)} households
          </div>
          <span>
            Group minimum to confirm: {quantityText.format(offer.minimum)} kg
          </span>
          <span>
            Minimum per buyer: {quantityText.format(offer.minimumPerBuyer)} kg
          </span>
          {open && (
            <span>
              {atMinimum
                ? "Minimum reached. Confirmation is scheduled for the deadline."
                : `${quantityText.format(offer.minimum - reserved)} kg more needed by the deadline.`}
            </span>
          )}
          {open && offer.reservation > 0 && (
            <span>
              Your illustrative request:{" "}
              {quantityText.format(offer.reservation)} kg.
            </span>
          )}
          {status === "confirmed" && (
            <span>
              <strong>Confirmed for simulated delivery.</strong>{" "}
              {quantityText.format(reserved)} kg will be processed.{" "}
              {quantityText.format(offer.capacity - reserved)} kg remains with
              the farmer.
            </span>
          )}
          {status === "expired" && (
            <span>
              <strong>Expired below the minimum.</strong> Requests were
              released. No delivery will be processed.
            </span>
          )}
        </div>
        {open && (
          <label className="collective-quantity">
            Your quantity (kg)
            <input
              form={`reserve-${offer.id}`}
              type="number"
              min={offer.minimumPerBuyer}
              max={available}
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <small>
              {quantityText.format(
                Number((offer.capacity - reserved).toPrecision(15)),
              )}{" "}
              kg unreserved
              {offer.reservation > 0
                ? ". You can also adjust your existing request."
                : "."}
            </small>
            {!validQuantity && (
              <small role="status">
                {available >= offer.minimumPerBuyer
                  ? `Enter between ${quantityText.format(offer.minimumPerBuyer)} and ${quantityText.format(available)} kg.`
                  : "The remaining stock is below the minimum per buyer."}
              </small>
            )}
          </label>
        )}
        {showEstimate && (
          <>
            <dl className="collective-prices">
              <div>
                <dt>Group delivery</dt>
                <dd>৳{offerMoney.format(total)}</dd>
              </div>
              <div>
                <dt>Individual delivery</dt>
                <dd>৳{offerMoney.format(individual)}</dd>
              </div>
            </dl>
            <p className="collective-saving">
              <strong>
                Save ৳{offerMoney.format(individual - total)} on{" "}
                {quantityText.format(pricedQuantity)} kg
              </strong>
              <span>Delivered to your door</span>
            </p>
          </>
        )}
        {(open || onShopIndividually) && (
          <div className="collective-actions">
            {open && (
              <form
                id={`reserve-${offer.id}`}
                onSubmit={(event) => {
                  event.preventDefault();
                  if (validQuantity) reserve(offer.id, quantity);
                }}
                className="collective-reservation-form"
              >
                <button className="btn" disabled={!validQuantity} type="submit">
                  {offer.reservation > 0
                    ? "Update reservation"
                    : "Buy together"}
                </button>
                {offer.reservation > 0 && (
                  <button
                    className="btn-outline"
                    type="button"
                    onClick={() => reserve(offer.id, 0)}
                  >
                    Leave purchase group
                  </button>
                )}
              </form>
            )}
            {onShopIndividually && (
              <button
                className="btn-outline"
                type="button"
                onClick={onShopIndividually}
              >
                Shop individually
              </button>
            )}
          </div>
        )}
        <details className="collective-costs">
          <summary>Group rules and cost breakdown</summary>
          <p>
            At the deadline, the group confirms if reservations reach the
            minimum. The farmer supplies the reserved quantity and keeps the
            unreserved stock. A district mediator delivers each confirmed order
            to its doorstep.
          </p>
          {showEstimate && (
            <p>
              Illustrative cost for {quantityText.format(pricedQuantity)} kg.
              Producer ৳{offerMoney.format(base)} + platform ৳
              {offerMoney.format(fee)} + shared transport ৳
              {offerMoney.format(transport)} + last-mile delivery ৳
              {offerMoney.format(partner)} = ৳{offerMoney.format(total)}.
            </p>
          )}
          {open && (
            <button
              className="btn-outline"
              type="button"
              onClick={() => closeForDemo(offer.id)}
            >
              Simulate deadline
            </button>
          )}
        </details>
      </div>
      <div className="collective-map-panel">
        {featured && (
          <div
            className={`demand-map ${offer.reservation > 0 && status !== "expired" ? "clustered" : ""}`}
          >
            <svg
              viewBox="0 0 500 320"
              aria-label="Illustrative neighborhood demand map"
            >
              <path
                d="M0 70L500 240M30 320L400 0M0 200L500 90M210 0L300 320"
                stroke="#b4c1a4"
                strokeWidth="14"
              />
              <path
                d="M0 70L500 240M30 320L400 0M0 200L500 90M210 0L300 320"
                stroke="#f8f5ec"
                strokeWidth="10"
              />
              {Array.from({ length: 14 }, (_, i) => (
                <g
                  key={i}
                  className="map-point"
                  style={{
                    transform:
                      offer.reservation > 0 && status !== "expired"
                        ? `translate(${(250 - (45 + ((i * 67) % 420))) * 0.55}px,${(160 - (35 + ((i * 41) % 250))) * 0.55}px)`
                        : "none",
                  }}
                >
                  <circle
                    cx={45 + ((i * 67) % 420)}
                    cy={35 + ((i * 41) % 250)}
                    r="9"
                    fill="#174d32"
                    stroke="#f8f5ec"
                    strokeWidth="4"
                  />
                </g>
              ))}
              <circle cx="250" cy="160" r="31" fill="#174d32" />
              <text
                x="250"
                y="165"
                textAnchor="middle"
                fill="#fff"
                fontSize="14"
              >
                KB
              </text>
            </svg>
            <span className="map-label">
              <MapPin size={14} /> Dhanmondi home delivery area
            </span>
          </div>
        )}
        <div className="collective-map-caption">
          {featured && <span>Illustrative delivery area</span>}
          {onBrowseGroups && (
            <button
              className="text-link"
              type="button"
              onClick={onBrowseGroups}
            >
              All collectives
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
export function Match() {
  const [query, setQuery] = useState(""),
    [matched, setMatched] = useState(false);
  return (
    <div className="match-box">
      <span className="eyebrow">PRODUCER DISCOVERY · PREDEFINED EXAMPLES</span>
      <h3>Your request. The right source.</h3>
      <label className="search">
        <input
          aria-label="Describe your produce request"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="I need 10 kg of tomatoes near Dhanmondi"
        />
      </label>
      <button
        className="text-link"
        onClick={() => {
          setQuery("10 kg of tomatoes near Dhanmondi");
          setMatched(true);
        }}
      >
        Try: 10 kg of tomatoes near Dhanmondi
      </button>
      <Btn onClick={() => setMatched(true)}>Show example matches</Btn>
      {matched && (
        <div className="match-result">
          <span className="pill">ILLUSTRATIVE MATCH</span>
          <h4>Rahima Begum · Narsingdi</h4>
          <p>
            100 kg available · ৳40/kg · Direct pickup or collective home
            delivery: ৳35 transportation + ৳20 last-mile fee.
          </p>
          <p>
            Why this example: enough stock, disclosed price, approved sample
            batch evidence, and collective home delivery availability.
          </p>
          <hr />
          <b>Alternative: Abdul Karim · Naogaon</b>
          <p>
            Rice producer, ৳62/kg. Does not meet the tomato request; shown to
            explain product fit.
          </p>
        </div>
      )}
    </div>
  );
}
export function Pickup({
  value,
  onChange,
  pickupOnly = false,
}: {
  pickupOnly?: boolean;
  value?: string;
  onChange?: (s: string) => void;
}) {
  const [local, setLocal] = useState("collection");
  const selected = value ?? local;
  return (
    <div>
      <span className="eyebrow">FULFILLMENT · THREE WAYS HOME</span>
      <h3>You choose the last mile.</h3>
      <div className="fulfillment">
        {[
          [
            "direct",
            "Direct producer pickup",
            "No platform delivery charge · Narsingdi farm · 8–11 AM",
          ],
          [
            "collection",
            "Collective home delivery",
            "৳35 shared transport + ৳20 last mile · Each home · 4–7 PM",
          ],
          [
            "delivery",
            "Doorstep delivery",
            "৳60 collection / transport + ৳40 last mile · Example next day",
          ],
        ]
          .filter(([id]) => !pickupOnly || id === "direct")
          .map(([id, title, desc]) => (
            <button
              key={id}
              className={selected === id ? "chosen" : ""}
              onClick={() => {
                setLocal(id);
                onChange?.(id);
              }}
            >
              {selected === id ? (
                <CheckCircle2 size={22} />
              ) : (
                <Truck size={22} />
              )}
              <span>
                <b>{title}</b>
                <small>{desc}</small>
              </span>
            </button>
          ))}
      </div>
      <p className="fine">
        Direct pickup retains the platform fee. Personal travel costs are
        separate. Bring your demo order code; all locations and time windows are
        fictional.
      </p>
    </div>
  );
}
function getOrderCosts(qty: number, fulfill: string, price: number) {
  const base = qty * price,
    fee = Math.round(base * 0.05 * 100) / 100,
    transport = fulfill === "direct" ? 0 : fulfill === "collection" ? 35 : 60,
    partner = fulfill === "direct" ? 0 : fulfill === "collection" ? 20 : 40;
  return {
    base,
    fee,
    transport,
    partner,
    total: base + fee + transport + partner,
  };
}

export function Breakdown({
  qty,
  fulfill,
  price = 40,
}: {
  qty: number;
  fulfill: string;
  price?: number;
}) {
  const { base, fee, transport, partner, total } = getOrderCosts(
    qty,
    fulfill,
    price,
  );
  return (
    <div className="breakdown">
      <span className="eyebrow">WHERE EVERY TAKA GOES · ILLUSTRATIVE</span>
      {[
        ["Producer proceeds", base],
        ["Platform fee", fee],
        ["Transportation", transport],
        ["Last-mile mediator", partner],
      ].map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <b>৳{value}</b>
        </div>
      ))}
      <div className="total">
        <span>Total payable</span>
        <b>৳{total}</b>
      </div>
    </div>
  );
}
export function Passport() {
  return (
    <div className="passport">
      <span className="eyebrow">ILLUSTRATIVE DIGITAL PRODUCT PASSPORT</span>
      <div className="section-head">
        <h3>Know your harvest.</h3>
        <div
          className="qr"
          aria-label="Decorative QR placeholder, not scannable"
        >
          {Array.from({ length: 49 }, (_, i) => (
            <i
              key={i}
              style={{
                background:
                  i % 3 === 0 || i % 7 < 2 ? "#174d32" : "transparent",
              }}
            />
          ))}
        </div>
      </div>
      <dl>
        {[
          ["Batch", "KB-TOM-001"],
          ["Producer", "Rahima Begum (fictional)"],
          ["Origin", "Narsingdi, Bangladesh"],
          ["Harvest date", "8 December 2026 (example)"],
          ["Quantity / selected price", "100 kg / ৳40 per kg"],
          ["Identity / producer status", "Separate example records reviewed"],
          ["Batch inspection", "Approved sample; visible quality only"],
          ["Collection", "Dhanmondi · 10 Dec · 4–7 PM"],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <small>
        QR-style placeholder. No safety certification or live verification
        implied.
      </small>
    </div>
  );
}
export function Impact() {
  return (
    <div>
      <span className="eyebrow">
        A FAIRER FUTURE · SCENARIO, NOT ACHIEVED IMPACT
      </span>
      <h2>
        Better for the hands
        <br />
        that feed us.
      </h2>
      <div className="stats">
        {[
          ["৳200", "Producer proceeds · 5 kg"],
          ["৳60", "5 kg group saving vs. ৳325 retail, after fees"],
          ["৳20", "Last-mile mediator service fee"],
          ["5 kg", "Illustrative produce traded"],
        ].map(([v, l]) => (
          <div key={l}>
            <strong>{v}</strong>
            <p>{l}</p>
          </div>
        ))}
      </div>
      <p>
        Scenario supports the ambition of SDG 2.3: producer income and market
        access, and SDG 12.3: less food loss. No measured or achieved impact is
        claimed.
      </p>
    </div>
  );
}
