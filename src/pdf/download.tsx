import { Document, Page, StyleSheet, Text, View, pdf } from "@react-pdf/renderer";
import { CV } from "../types";

const s = StyleSheet.create({
  page: { padding: 44, fontSize: 10.5, lineHeight: 1.45, color: "#1c2430" },
  name: { fontSize: 24, fontFamily: "Helvetica-Bold", lineHeight: 1.2 },
  title: { fontSize: 13, color: "#2346a0", marginBottom: 4 },
  h: { fontSize: 12, fontFamily: "Helvetica-Bold", color: "#2346a0", marginTop: 16, marginBottom: 6 },
  bold: { fontFamily: "Helvetica-Bold" },
  item: { marginBottom: 8 },
});

function Doc({ cv }: { cv: CV }) {
  return (
    <Document title={`CV ${cv.name}`}>
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{cv.name}</Text>
        <Text style={s.title}>{cv.title}</Text>
        <Text>{[cv.email, cv.phone, cv.city].filter(Boolean).join("  |  ")}</Text>
        {cv.profile ? (<><Text style={s.h} minPresenceAhead={40}>Profil</Text><Text>{cv.profile}</Text></>) : null}
        {cv.experiences.length > 0 && <Text style={s.h} minPresenceAhead={60}>Expériences</Text>}
        {cv.experiences.map((e) => (
          <View key={e.id} style={s.item} wrap={false}>
            <Text style={s.bold}>{[e.role, e.company].filter(Boolean).join(", ")}</Text>
            <Text>{e.period}</Text>
            <Text>{e.details}</Text>
          </View>
        ))}
        {cv.skills ? (<><Text style={s.h} minPresenceAhead={40}>Compétences</Text><Text>{cv.skills}</Text></>) : null}
      </Page>
    </Document>
  );
}

export async function downloadPdf(cv: CV) {
  const blob = await pdf(<Doc cv={cv} />).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `CV-${cv.name.trim().replace(/\s+/g, "-") || "sans-nom"}.pdf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
