"use client";
import { useState } from "react";
import { Truck, CheckCircle2 } from "lucide-react";
const deliveryFixtures = [
  { id: "KB-ORDER-001", area: "Dhanmondi · Zone A", quantity: "5 kg", fee: 20 },
  {
    id: "KB-ORDER-002",
    area: "Dhanmondi · Zone B",
    quantity: "10 kg",
    fee: 25,
  },
  { id: "KB-ORDER-003", area: "Dhanmondi · Zone C", quantity: "5 kg", fee: 20 },
];
export function Logistics({ mode }: { mode: string }) {
  const [collected, setCollected] = useState(false);
  const [weight, setWeight] = useState(100);
  const [condition, setCondition] = useState("Normal visible appearance");
  const [delivered, setDelivered] = useState<string[]>([]);
  return (
    <section className="logistics">
      <span className="eyebrow">
        DHAKA DISTRICT · DHANMONDI COVERAGE · ALL RECORDS ILLUSTRATIVE
      </span>
      <h3>
        {mode === "Collections"
          ? "Collect with care."
          : mode === "Earnings"
            ? "Every service, accounted for."
            : "One shipment. Individual doorsteps."}
      </h3>
      {mode === "Collections" ? (
        <div className="panel">
          <h4>KB-TOM-001 · Rahima Begum</h4>
          <p>
            From the Narsingdi producer, the source mediator arranges district
            transport to the Dhaka mediator. Source and destination
            responsibilities are separate.
          </p>
          <p>
            100 kg tomatoes · Example collection 10 Dec, 8–11 AM. Producer price
            remains ৳40/kg.
          </p>
          <label>
            Collected weight (kg)
            <input
              type="number"
              min="0"
              max="100"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
            />
          </label>
          <label>
            Visible condition
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
            >
              <option>Normal visible appearance</option>
              <option>Visible damage — review required</option>
              <option>Quantity discrepancy — review required</option>
            </select>
          </label>
          <button className="btn" onClick={() => setCollected(true)}>
            Record illustrative collection <CheckCircle2 size={18} />
          </button>
          {collected && (
            <p role="status">
              Local collection record: {weight} kg · {condition}. No assignment
              or shipment created.
            </p>
          )}
        </div>
      ) : mode === "Earnings" ? (
        <div className="panel">
          {[
            ["Collection service", 60],
            ["Transportation service", 90],
            ["Last-mile services", 65],
            ["Gross service earnings", 215],
            ["Example operating expenses", 75],
            ["Illustrative net earnings", 140],
          ].map(([label, value]) => (
            <div className="table-row" key={label}>
              <span>{label}</span>
              <strong>৳{value}</strong>
            </div>
          ))}
          <p className="fine">
            Example shift totals, separate from any single buyer’s delivery
            allocation. No payout or financial account.
          </p>
        </div>
      ) : (
        <>
          <div className="panel">
            <Truck />
            <h4>KB-SHIP-001 · Dhanmondi collective</h4>
            <p>
              100 kg shipment target · 80 kg reserved. The rows below are a
              separate confirmed sample shipment of 20 kg; they illustrate
              last-mile distribution, not the open group’s current status.
            </p>
            <ol className="route-strip" aria-label="Delivery steps">
              <li>Producer</li>
              <li>Source mediator</li>
              <li>Dhaka mediator</li>
              <li>Each home</li>
            </ol>
            <p>
              {delivered.length} / 3 sample deliveries completed · Fictional
              window 10 Dec, 4–7 PM
            </p>
          </div>
          {deliveryFixtures.map((order) => (
            <div className="panel" key={order.id}>
              <span className="pill">
                {delivered.includes(order.id)
                  ? "COMPLETED EXAMPLE"
                  : "OUT FOR DELIVERY EXAMPLE"}
              </span>
              <h4>{order.id}</h4>
              <p>
                {order.area} · {order.quantity} · Last-mile fee ৳{order.fee}
              </p>
              <p className="fine">
                No precise address or personal customer information.
              </p>
              <button
                className="btn-outline"
                disabled={delivered.includes(order.id)}
                onClick={() => setDelivered([...delivered, order.id])}
              >
                {delivered.includes(order.id)
                  ? "Recorded locally"
                  : "Confirm example delivery"}
              </button>
            </div>
          ))}
        </>
      )}
    </section>
  );
}
