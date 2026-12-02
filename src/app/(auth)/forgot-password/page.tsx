import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/arabic-accent";

export const metadata: Metadata = { title: "Forgot Password | AutoAuction" };

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-[#f2eee6] text-[#1e293b]">
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col px-4 py-12">
        <PageHeading title="Reset Password" arabic="إعادة تعيين كلمة المرور" titleClassName="text-xl" />
        <p className="mt-1 text-xs text-[#64748b]">
          Enter your account email to receive a password reset link valid for 30 minutes.
        </p>
        <ForgotPasswordForm />
      </main>
      <SiteFooter />
    </div>
  );
}
