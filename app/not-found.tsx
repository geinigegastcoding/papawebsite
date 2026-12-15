import type { Metadata } from "next";
import { GerhardNotFound } from "../components/gerhard-site";

// Zonder dit erft de 404 de titel en canonical van de homepage.
export const metadata: Metadata = {
  title: "Pagina niet gevonden | Magis Data Intelligence",
  description: "De opgevraagde pagina bestaat niet of is verplaatst.",
  alternates: null,
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false },
};

export default function NotFound() { return <GerhardNotFound />; }
