import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AuthForm } from "@/components/auth/auth-form";
import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/arabic-accent";

export const metadata: Metadata = { title: "Sign In | AutoAuction" };

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f2eee6] text-[#1e293b]">
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col px-4 py-12">
        <PageHeading title="Member Sign In" arabic="تسجيل الدخول" titleClassName="text-xl" />
        <p className="mt-1 text-xs text-[#64748b]">Sign in to bid, buy and track vehicle auctions.</p>
        <AuthForm mode="login" />
      </main>
      <SiteFooter />
    </div>
  );
}
