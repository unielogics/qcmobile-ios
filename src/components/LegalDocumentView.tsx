// Mobile-styled renderer for /privacy, /terms, /disclosures. Mirrors the
// QCDashboard <LegalDocumentView> + QCWeb <LegalPage> but uses RN
// primitives, design tokens from useTheme(), and an Expo-Router back
// button (no native nav header — _layout sets headerShown:false).

import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTheme } from "@/design-system/ThemeProvider";
import { Icon } from "@/design-system/Icon";
import { Card } from "@/design-system/primitives";
import { COMPANY_NAME, type LegalDocument } from "@/lib/legal";

type PeerLink = { href: "/privacy" | "/terms" | "/disclosures"; label: string; labelEs: string };

interface Props {
  doc: LegalDocument;
  docEs: LegalDocument;
  // Cross-links shown in a thin footer band so users can hop between
  // Privacy / Terms / Disclosures without going back to Settings.
  peers?: PeerLink[];
}

export function LegalDocumentView({ doc: docEn, docEs, peers = [] }: Props) {
  const { t } = useTheme();
  const router = useRouter();
  const { lang } = useLocalSearchParams<{ lang?: string }>();
  const es = lang === "es";
  const doc = es ? docEs : docEn;
  const backLabel = es ? "Volver" : "Back";
  const switchLabel = es ? "English" : "Español";
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.bg }} edges={["top"]}>
      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 80, gap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel={backLabel}
            style={{ flexDirection: "row", alignItems: "center", gap: 6, minHeight: 44 }}
          >
            <Icon name="arrowL" size={14} color={t.brand} />
            <Text style={{ color: t.brand, fontWeight: "700", fontSize: 13 }}>{backLabel}</Text>
          </Pressable>
          <Pressable
            onPress={() => router.setParams({ lang: es ? "en" : "es" })}
            accessibilityRole="button"
            accessibilityLabel={switchLabel}
            style={{ minHeight: 44, justifyContent: "center", paddingHorizontal: 8 }}
          >
            <Text style={{ color: t.brand, fontWeight: "700", fontSize: 14 }}>{switchLabel}</Text>
          </Pressable>
        </View>

        {/* Eyebrow + title + effective-date subtitle */}
        <View style={{ gap: 6 }}>
          <Text
            style={{
              fontSize: 10.5,
              fontWeight: "800",
              letterSpacing: 1.4,
              textTransform: "uppercase",
              color: t.petrol,
            }}
          >
            {COMPANY_NAME}
          </Text>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "800",
              letterSpacing: -0.4,
              color: t.ink,
              lineHeight: 30,
            }}
          >
            {doc.title}
          </Text>
          <Text style={{ fontSize: 12, color: t.ink3, marginTop: 2 }}>
            {es ? "Fecha de vigencia" : "Effective"} {doc.effectiveDate}
          </Text>
        </View>

        {/* Preamble (entity, contact and version) */}
        {doc.preamble ? (
          <Card pad={14}>
            <Text style={{ fontSize: 12.5, color: t.ink2, lineHeight: 19 }}>
              {doc.preamble}
            </Text>
          </Card>
        ) : null}

        {/* Sections */}
        <Card pad={16}>
          <View style={{ gap: 18 }}>
            {doc.sections.map((section, i) => (
              <View key={i} style={{ gap: 8 }}>
                {section.heading ? (
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "800",
                      color: t.ink,
                      letterSpacing: -0.2,
                    }}
                  >
                    {section.heading}
                  </Text>
                ) : null}
                <View style={{ gap: 8 }}>
                  {section.paragraphs.map((p, j) => (
                    <Text
                      key={j}
                      style={{ fontSize: 13, color: t.ink2, lineHeight: 19.5 }}
                    >
                      {p}
                    </Text>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </Card>

        {/* Peer cross-links — keeps users inside the legal triad */}
        {peers.length > 0 ? (
          <View style={{ marginTop: 4, gap: 8 }}>
            <Text
              style={{
                fontSize: 10.5,
                fontWeight: "800",
                letterSpacing: 1.2,
                textTransform: "uppercase",
                color: t.ink3,
              }}
            >
              {es ? "Lea también" : "Also read"}
            </Text>
            {peers.map((p) => (
              <Pressable
                key={p.href}
                accessibilityRole="link"
                onPress={() => router.push({ pathname: p.href, params: { lang: es ? "es" : "en" } })}
                style={({ pressed }) => ({
                  flexDirection: "row",
                  alignItems: "center",
                  paddingVertical: 12,
                  paddingHorizontal: 14,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: t.line,
                  backgroundColor: pressed ? t.surface2 : t.surface,
                  gap: 10,
                })}
              >
                <View
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    backgroundColor: t.surface2,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name="doc" size={14} color={t.ink2} />
                </View>
                <Text style={{ flex: 1, fontSize: 13, fontWeight: "600", color: t.ink }}>
                  {es ? p.labelEs : p.label}
                </Text>
                <Icon name="chevR" size={14} color={t.ink4} />
              </Pressable>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
