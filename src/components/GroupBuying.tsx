"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type GroupDraft = {
  product: string;
  origin: string;
  price: number;
  capacity: number;
  minimum: number;
  minimumPerBuyer: number;
  deadline: number;
};
type GroupOffer = GroupDraft & {
  id: string;
  otherReservations: number;
  otherHouseholds: number;
  reservation: number;
  closedForDemo?: boolean;
};

const sample: GroupOffer = {
  id: "dhanmondi-tomatoes",
  product: "Fresh field tomatoes",
  origin: "Narsingdi",
  price: 40,
  capacity: 250,
  minimum: 100,
  minimumPerBuyer: 5,
  deadline: Date.parse("2026-12-10T18:00:00+06:00"),
  otherReservations: 80,
  otherHouseholds: 12,
  reservation: 0,
};

export const quantityText = new Intl.NumberFormat("en-BD", {
  maximumFractionDigits: 6,
});
export const localDeadline = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka",
  dateStyle: "medium",
  timeStyle: "short",
});

export function reservedQuantity(offer: GroupOffer) {
  return Number((offer.otherReservations + offer.reservation).toPrecision(15));
}

export function maxBuyerQuantity(offer: GroupOffer) {
  return Number((offer.capacity - offer.otherReservations).toPrecision(15));
}

export function isBuyerQuantityValid(offer: GroupOffer, quantity: number) {
  return (
    Number.isFinite(quantity) &&
    quantity >= offer.minimumPerBuyer &&
    quantity <= maxBuyerQuantity(offer)
  );
}

export function groupStatus(offer: GroupOffer, now: number) {
  if (!offer.closedForDemo && now < offer.deadline) return "open";
  return reservedQuantity(offer) >= offer.minimum ? "confirmed" : "expired";
}

type GroupBuying = {
  offers: GroupOffer[];
  now: number;
  publish: (draft: GroupDraft) => void;
  reserve: (id: string, quantity: number) => void;
  closeForDemo: (id: string) => void;
  reset: () => void;
};
const GroupContext = createContext<GroupBuying | null>(null);

export function GroupBuyingProvider({ children }: { children: ReactNode }) {
  const [offers, setOffers] = useState([sample]);
  const [now, setNow] = useState(0);
  const offerSequence = useRef(0);

  useEffect(() => {
    let timer: number | undefined;
    function tick() {
      window.clearTimeout(timer);
      const current = Date.now();
      setNow(current);
      const next = Math.min(
        ...offers
          .filter((offer) => !offer.closedForDemo && offer.deadline > current)
          .map((offer) => offer.deadline),
      );
      if (Number.isFinite(next)) {
        timer = window.setTimeout(
          tick,
          Math.min(next - current, 2_147_483_647),
        );
      }
    }
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [offers]);

  function publish(draft: GroupDraft) {
    const id = `seller-offer-${++offerSequence.current}`;
    setOffers((previous) => [
      {
        ...draft,
        id,
        otherReservations: 0,
        otherHouseholds: 0,
        reservation: 0,
      },
      ...previous,
    ]);
  }

  function reserve(id: string, quantity: number) {
    const submittedAt = Date.now();
    setNow(submittedAt);
    setOffers((previous) =>
      previous.map((offer) => {
        if (offer.id !== id || groupStatus(offer, submittedAt) !== "open")
          return offer;
        if (quantity !== 0 && !isBuyerQuantityValid(offer, quantity))
          return offer;
        return { ...offer, reservation: quantity };
      }),
    );
  }

  function closeForDemo(id: string) {
    setOffers((previous) =>
      previous.map((offer) =>
        offer.id === id ? { ...offer, closedForDemo: true } : offer,
      ),
    );
  }

  return (
    <GroupContext.Provider
      value={{
        offers,
        now,
        publish,
        reserve,
        closeForDemo,
        reset: () => setOffers([sample]),
      }}
    >
      {children}
    </GroupContext.Provider>
  );
}

export function useGroupBuying() {
  const context = useContext(GroupContext);
  if (!context)
    throw new Error("Group buying must be used within its provider.");
  return context;
}
