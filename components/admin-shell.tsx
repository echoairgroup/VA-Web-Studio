"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export function AdminShell({ children, email }: { children: React.ReactNode; email: string | null }) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function signOut() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return;
    setSigningOut(true);
    const supabase = createBrowserClient(url, key);
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="container admin-topbar__inner">
          <BrandMark />
          <div className="admin-topbar__right">
            <Link href="/admin" className="admin-topbar__link">Enquiries</Link>
            <span className="admin-user">{email || "Administrator"}</span>
            <button type="button" className="admin-signout" onClick={signOut} disabled={signingOut}>{signingOut ? "Signing out…" : "Sign out"}</button>
          </div>
        </div>
      </header>
      <main className="admin-main">{children}</main>
    </div>
  );
}