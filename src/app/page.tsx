import type { Metadata, Viewport } from "next";
import Landing from "../components/landing/Landing";

export const metadata: Metadata = {
  title: "Khamar bhAi | Every harvest has a story",
  description:
    "Follow one seed through Bangladesh’s fields, producers and communities to the family table.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function Home() {
  return <Landing />;
}
