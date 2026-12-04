import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/hind-siliguri/400.css";
import "./globals.css";
import { GroupBuyingProvider } from "../components/GroupBuying";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Khamar bhAi — From farm to family, fairly.",
  description:
    "An illustrative, frontend-only direct-commerce experience for Bangladesh.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <GroupBuyingProvider>{children}</GroupBuyingProvider>
      </body>
    </html>
  );
}
