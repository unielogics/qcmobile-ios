import { LegalDocumentView } from "@/components/LegalDocumentView";
import { PRIVACY_POLICY, PRIVACY_POLICY_ES } from "@/lib/legal";

export default function PrivacyScreen() {
  return (
    <LegalDocumentView
      doc={PRIVACY_POLICY}
      docEs={PRIVACY_POLICY_ES}
      peers={[
        { href: "/terms", label: "Terms & Conditions", labelEs: "Términos y condiciones" },
        { href: "/disclosures", label: "Funding / AI / Communications Disclosure", labelEs: "Divulgación sobre financiamiento, IA, comunicaciones y la plataforma" },
      ]}
    />
  );
}
