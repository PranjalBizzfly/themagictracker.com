import type { Metadata } from "next";
import { AdminLogin } from "@/components/ama/AdminLogin";
import { AdminDashboard } from "@/components/ama/AdminDashboard";
import { adminEnabled, isAdmin } from "@/lib/ama/security";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AMA Admin | The Magic Tracker",
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminAmaPage() {
  const enabled = adminEnabled();
  const authed = enabled && (await isAdmin());
  return (
    <section className="section-y">
      <div className="container-x">{authed ? <AdminDashboard /> : <AdminLogin configured={enabled} />}</div>
    </section>
  );
}
