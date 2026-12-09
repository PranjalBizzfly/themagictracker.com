import type { Metadata } from "next";
import { FairPrice } from "@/components/FairPrice";
import "@/components/fx/fx.css";
import "./fair-price.css";

export const metadata: Metadata = {
  title: "Fair Price Guarantee",
  description: "Country-based pricing for The Magic Tracker paid plans, set by GDP per capita from the World Bank. Find your country and its pricing tier.",
  alternates: { canonical: "/pricing/fair-price-guarantee" },
};

export default function Page() {
  return <FairPrice />;
}
