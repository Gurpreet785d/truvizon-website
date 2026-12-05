import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata = pageMeta({ title: "Terms & Conditions", description: "The terms that govern your use of the Truvizon website, including content, enquiries, intellectual property and liability.", path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="4 December 2026"
      sections={[
        { h: "Using this website", p: ["By using this website you agree to these terms. If you do not agree, please do not use the site."] },
        { h: "Content", p: ["The content on this website is for general information about Truvizon and our services. It is not professional advice and may change without notice.", "Unless stated otherwise, all text, design, graphics and code on this site belong to Truvizon. You may not copy or reuse them without permission."] },
        { h: "Client work", p: ["Projects shown on this website are presented with our clients' permission. Brand names and logos belong to their respective owners."] },
        { h: "Services", p: ["Any services we provide are governed by a separate written agreement or proposal. Nothing on this website is a guarantee of specific results."] },
        { h: "Links", p: ["We may link to other websites. We are not responsible for their content or practices."] },
        { h: "Liability", p: ["To the extent permitted by law, Truvizon is not liable for any loss arising from use of this website."] },
        { h: "Governing law", p: ["These terms are governed by the laws of India, and courts in Chandigarh have jurisdiction."] },
        { h: "Contact", p: [`Questions about these terms? Email ${site.email}.`] },
      ]}
    />
  );
}
