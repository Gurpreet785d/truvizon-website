import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How Truvizon collects, uses and protects the personal information you share through our website and enquiry form.", path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="4 December 2026"
      sections={[
        { h: "Who we are", p: [`Truvizon ("we", "us") is a creative and digital growth agency based in ${site.location}. This policy explains how we handle personal information collected through this website.`] },
        { h: "What we collect", p: ["When you submit our enquiry form we collect your name, business name, phone number, email address, industry, the services you're interested in, your budget range and the goals you share.", "We also collect anonymous usage data (such as pages visited and device type) through analytics tools like Google Analytics, using cookies or similar technologies."] },
        { h: "How we use it", p: ["We use enquiry details only to respond to you, prepare for conversations and provide services you ask for. We use analytics data to understand how the website is used and to improve it.", "We do not sell your personal information."] },
        { h: "Sharing", p: ["We share information only with service providers who help us run this website and respond to enquiries (for example, email delivery and analytics providers), and only as needed for that purpose, or where required by law."] },
        { h: "Retention and security", p: ["We keep enquiry information for as long as needed to respond and, if we work together, for the duration of our relationship and any legal record-keeping period. We use reasonable technical and organisational measures to protect it."] },
        { h: "Your rights", p: ["You can ask us to access, correct or delete the personal information we hold about you, or withdraw consent, in line with applicable Indian law including the Digital Personal Data Protection Act, 2023."] },
        { h: "Contact", p: [`For any privacy question or request, email ${site.email}.`] },
      ]}
    />
  );
}
