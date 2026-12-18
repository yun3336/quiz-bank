import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "回報問題｜題庫刷題",
  description: "回報 Bug、提出建議，或其他意見回饋",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const endpoint = process.env.PUBLIC_FEEDBACK_ENDPOINT?.trim() || undefined;

  return (
    <div className="space-y-6 qb-in">
      <PageHeader
        title="回報問題"
        desc="遇到錯誤、有功能建議，或想留下其他意見，歡迎在此告訴我們，或直接電郵 3toolsbox@gmail.com 。"
      />
      <ContactForm endpoint={endpoint} />
    </div>
  );
}
