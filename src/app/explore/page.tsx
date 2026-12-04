import { ShoppingBag, Sprout } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./role.module.css";

export const metadata: Metadata = { title: "Choose your role | Khamar bhAi" };

export default function Explore() {
  return (
    <main className={styles.page}>
      <Link prefetch={false} className={styles.brand} href="/">
        <Sprout size={24} /> Khamar <strong>bhAi</strong>
      </Link>
      <div className={styles.intro}>
        <h1>
          How are you joining
          <br /> the harvest?
        </h1>
        <p>
          Choose how you want to use the marketplace. Products, prices and
          activity are illustrative.
        </p>
      </div>
      <div className={styles.roles}>
        <Link
          prefetch={false}
          href="/seller"
          className={styles.seller}
          aria-label="Seller"
        >
          <Sprout size={43} strokeWidth={1.35} />
          <h2>Seller</h2>
          <p>List what you grow and reach more households.</p>
        </Link>
        <Link
          prefetch={false}
          href="/marketplace"
          className={styles.buyer}
          aria-label="Buyer"
        >
          <ShoppingBag size={41} strokeWidth={1.35} />
          <h2>Buyer</h2>
          <p>Shop from producers or buy together with neighbors.</p>
        </Link>
      </div>
    </main>
  );
}
