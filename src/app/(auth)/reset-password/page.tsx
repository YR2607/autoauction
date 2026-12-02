import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/arabic-accent";

export const metadata: Metadata = { title: "Set new password" };

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  return (
    <div className="min-h-screen bg-[#f2eee6] text-[#1e293b]">
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col px-4 py-12">
        <PageHeading title="Set a New Password" arabic="تعيين كلمة مرور جديدة" titleClassName="text-xl" />
        {token ? (
          <ResetPasswordForm token={token} />
        ) : (
          <p className="mt-4 rounded-none panel-warm p-5 text-xs text-[#64748b]">
            This page needs a valid reset link. Request one on the{" "}
            <a href="/forgot-password" className="font-semibold text-primary hover:underline">
              forgot password
            </a>{" "}
            page.
          </p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
