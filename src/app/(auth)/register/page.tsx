import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AuthForm } from "@/components/auth/auth-form";
import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/arabic-accent";

export const metadata: Metadata = { title: "Register | AutoAuction" };

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#f2eee6] text-[#1e293b]">
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col px-4 py-12">
        <PageHeading title="Register Account" arabic="إنشاء حساب" titleClassName="text-xl" />
        <p className="mt-1 text-xs text-[#64748b]">Create an account to participate in live auctions and buy vehicles.</p>
        <AuthForm mode="register" />
      </main>
      <SiteFooter />
    </div>
  );
}
