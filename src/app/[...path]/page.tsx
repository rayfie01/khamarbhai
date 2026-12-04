import ProductApp from "../ProductApp";
import { products } from "../../data/fixtures";
export const dynamicParams = false;
export function generateStaticParams() {
  const paths = [
    "marketplace",
    "collective",
    "collective/dhanmondi",
    "cart",
    "checkout",
    "account",
    "account/orders",
    "account/orders/KB-ORDER-001",
    "seller",
    "seller/listings",
    "seller/listings/new",
    "seller/pricing",
    "seller/demand",
    "seller/orders",
    "seller/earnings",
    "mediator",
    "mediator/collections",
    "mediator/deliveries",
    "mediator/earnings",
    "admin",
    "demo",
    "match",
    "impact",
    ...products.flatMap((p) => [`product/${p.id}`, `producer/${p.id}`]),
    ...["Agriculture", "Poultry", "Fisheries", "Dairy", "Livestock"].map(
      (c) => `marketplace/category/${c}`,
    ),
  ];
  return paths.map((path) => ({ path: path.split("/") }));
}
const views: Record<string, string> = {
  seller: "producer",
  mediator: "partner",
  admin: "admin",
  demo: "demo",
  match: "match",
  impact: "impact",
  cart: "cart",
  checkout: "cart",
  collective: "groups",
  account: "orders",
  producer: "storefront",
};
export default async function StaticPage({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  return <ProductApp initialView={views[path[0]] || "market"} />;
}
