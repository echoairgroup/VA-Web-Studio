import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/admin";
import { AdminLoginForm } from "@/components/admin-login-form";
import { BrandMark } from "@/components/brand-mark";

export const metadata: Metadata = { title: "Administrator sign in", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  const admin = await getAdminContext();
  if (admin) redirect("/admin");

  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <BrandMark />
        <span className="eyebrow">Private area</span>
        <h1>Administrator sign in</h1>
        <p>This area is reserved for the VA Web Studio administrator.</p>
        <AdminLoginForm configured={configured} />
        <a className="admin-back-link" href="/">← Back to the public website</a>
      </div>
    </div>
  );
}