import { LegalDocumentView } from "@/components/LegalDocumentView";
import { FUNDING_AI_DISCLOSURE, FUNDING_AI_DISCLOSURE_ES } from "@/lib/legal";

export default function DisclosuresScreen() {
  return (
    <LegalDocumentView
      doc={FUNDING_AI_DISCLOSURE}
      docEs={FUNDING_AI_DISCLOSURE_ES}
      peers={[
        { href: "/privacy", label: "Privacy Policy", labelEs: "Política de privacidad" },
        { href: "/terms", label: "Terms & Conditions", labelEs: "Términos y condiciones" },
      ]}
    />
  );
}
