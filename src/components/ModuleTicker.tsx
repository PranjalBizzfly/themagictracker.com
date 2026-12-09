"use client";

import React from "react";
import { Archive, ClipboardCheck, FileSpreadsheet, QrCode, ShoppingCart, TrendingDown, UserCheck, Wrench, Hammer, Boxes } from "lucide-react";
import { IntegrationMarquee } from "./IntegrationMarquee";

const MODULES = [
  { icon: Boxes, name: "Asset register", href: "/platform/asset-register" },
  { icon: QrCode, name: "QR labels", href: "/features/qr-label-generation" },
  { icon: UserCheck, name: "Allocations", href: "/platform/asset-allocations" },
  { icon: Wrench, name: "Preventive maintenance", href: "/platform/preventive-maintenance" },
  { icon: Hammer, name: "Repairs", href: "/platform/repairs-management" },
  { icon: ClipboardCheck, name: "Field audits", href: "/platform/field-audits-and-audit-cycles" },
  { icon: TrendingDown, name: "Depreciation", href: "/platform/depreciation-and-gst-credit" },
  { icon: Archive, name: "Consumables", href: "/platform/consumables-tracking" },
  { icon: ShoppingCart, name: "Procurement", href: "/platform/procurement-requests" },
  { icon: FileSpreadsheet, name: "CSV & Excel import", href: "/features/csv-and-excel-bulk-import" },
];

export function ModuleTicker() {
  return <IntegrationMarquee items={MODULES} label="Platform Modules" />;
}
