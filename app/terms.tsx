import { LegalDocumentView } from "@/components/LegalDocumentView";
import { TERMS_AND_CONDITIONS, TERMS_AND_CONDITIONS_ES } from "@/lib/legal";

export default function TermsScreen() {
  return (
    <LegalDocumentView
      doc={TERMS_AND_CONDITIONS}
      docEs={TERMS_AND_CONDITIONS_ES}
      peers={[
        { href: "/privacy", label: "Privacy Policy", labelEs: "Política de privacidad" },
        { href: "/disclosures", label: "Funding / AI / Communications Disclosure", labelEs: "Divulgación sobre financiamiento, IA, comunicaciones y la plataforma" },
      ]}
    />
  );
}
