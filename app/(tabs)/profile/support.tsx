// app/support.tsx
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";

import { useRouter } from "expo-router";

type Ticket = { id: string; title: string; status: "In Progress" | "Resolved" };

export const options = {
  headerShown: false,
};

const FAQS = [
  { q: "How do I see my assigned deliveries?", a: "You can view all your active and upcoming deliveries in the 'Orders' section of your app." },
  { q: "How can I mark an order as delivered?", a: "Open the delivery details and tap 'Mark as Delivered' once the order reaches the customer." },
  { q: "How do I report a problem with a delivery?", a: "If there's an issue, contact support from the Help section in your app." },
];

export default function SupportScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0); // open first by default
  const [tickets] = useState<Ticket[]>([
    { id: "T-123", title: "Order delivery issue", status: "In Progress" },
    { id: "T-124", title: "Payment refund request", status: "Resolved" },
  ]);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <SafeAreaView style={s.screen}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={s.back}>←</Text>
        </TouchableOpacity>
        <Text style={s.brand}>Support</Text>
      </View>

      <ScrollView contentContainerStyle={s.wrap} keyboardShouldPersistTaps="handled">
        <TextInput
          placeholder="How can we help you?"
          value={query}
          onChangeText={setQuery}
          style={s.search}
        />

        <Text style={s.sectionTitle}>Frequently Asked Questions</Text>

        {FAQS.map((f, i) => (
          <View key={i} style={s.faqCard}>
            <TouchableOpacity onPress={() => setOpenIndex(openIndex === i ? null : i)} style={s.faqHeader}>
              <Text style={s.faqQ}>{f.q}</Text>
              <Text style={s.faqToggle}>{openIndex === i ? "˄" : "˅"}</Text>
            </TouchableOpacity>
            {openIndex === i && <Text style={s.faqA}>{f.a}</Text>}
          </View>
        ))}

        <Text style={[s.sectionTitle, { marginTop: 12 }]}>Your Support Tickets</Text>
        {tickets.map((t) => (
          <View key={t.id} style={s.ticket}>
            <View>
              <Text style={{ fontWeight: "700" }}>{t.title}</Text>
              <Text style={{ color: "#999", marginTop: 6 }}>2 hours ago</Text>
            </View>
            <View style={s.ticketRight}>
              <Text style={[s.ticketStatus, t.status === "Resolved" ? s.resolved : s.inProgress]}>
                {t.status}
              </Text>
              <TouchableOpacity>
                <Text style={s.viewDetails}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <Text style={[s.sectionTitle, { marginTop: 18 }]}>Contact Us</Text>
        <View style={s.contactRow}>
          <TouchableOpacity style={[s.contactBtn, { backgroundColor: "#2D9CDB" }]}>
            <Text style={s.contactLabel}>Call Support</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.contactBtn, { backgroundColor: "#7C4DFF" }]}>
            <Text style={s.contactLabel}>Email Support</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.contactBtn, { backgroundColor: "#25D366" }]}>
            <Text style={s.contactLabel}>Whatsapp</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Chat FAB */}
      <TouchableOpacity style={s.chatFab} onPress={() => setChatOpen(true)}>
        <Text style={{ color: "#fff", fontWeight: "700" }}>Chat With Us</Text>
      </TouchableOpacity>

      {/* Simple chat modal */}
      <Modal visible={chatOpen} animationType="slide" transparent>
        <View style={s.modalOverlay}>
          <View style={s.chatModal}>
            <View style={s.chatHeader}>
              <Text style={{ fontWeight: "700" }}>Chat Support</Text>
              <TouchableOpacity onPress={() => setChatOpen(false)}>
                <Text style={{ fontSize: 18 }}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={s.chatBody}>
              <Text style={{ color: "#777" }}>Hi! How can I help you today?</Text>
              {/* chat messages would go here */}
            </View>

            <View style={s.chatInputRow}>
              <TextInput placeholder="Type your message..." style={s.chatInput} />
              <TouchableOpacity style={s.sendBtn}>
                <Text style={{ color: "#fff" }}>➤</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* styles */
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  header: { height: 56, flexDirection: "row", alignItems: "center", paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: "#eee" },
  back: { fontSize: 20, marginRight: 8 },
  brand: { color: "#E84C63", fontWeight: "700", fontSize: 16 },

  wrap: { padding: 16, paddingBottom: 140 },
  search: { backgroundColor: "#f6f6f6", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, marginTop: 12 },

  sectionTitle: { fontWeight: "700", marginTop: 16, marginBottom: 8 },
  faqCard: { backgroundColor: "#fff", borderRadius: 10, borderWidth: 1, borderColor: "#f0f0f0", marginBottom: 10, overflow: "hidden" },
  faqHeader: { flexDirection: "row", justifyContent: "space-between", padding: 14, alignItems: "center" },
  faqQ: { fontWeight: "600" },
  faqToggle: { color: "#777" },
  faqA: { paddingHorizontal: 14, paddingBottom: 14, color: "#666" },

  ticket: { backgroundColor: "#fff", borderRadius: 10, borderWidth: 1, borderColor: "#f0f0f0", padding: 14, flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  ticketRight: { alignItems: "flex-end" },
  ticketStatus: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 18, fontWeight: "700" },
  inProgress: { backgroundColor: "#E6F0FF", color: "#3B82F6" },
  resolved: { backgroundColor: "#E6FFF0", color: "#0B8A4F" },
  viewDetails: { color: "#E84C63", marginTop: 8 },

  contactRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  contactBtn: { flex: 1, padding: 12, borderRadius: 10, marginRight: 8, alignItems: "center" },
  contactLabel: { color: "#fff", fontWeight: "700" },

  chatFab: { position: "absolute", right: 16, bottom: 24, backgroundColor: "#E84C63", paddingHorizontal: 18, paddingVertical: 12, borderRadius: 32, elevation: 6 },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)", justifyContent: "flex-end" },
  chatModal: { backgroundColor: "#fff", borderTopLeftRadius: 12, borderTopRightRadius: 12, padding: 12 },
  chatHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: "#eee" },
  chatBody: { padding: 12, minHeight: 120 },
  chatInputRow: { flexDirection: "row", alignItems: "center", padding: 8 },
  chatInput: { flex: 1, backgroundColor: "#f6f6f6", borderRadius: 24, paddingHorizontal: 14, paddingVertical: 10, marginRight: 8 },
  sendBtn: { backgroundColor: "#E84C63", width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
});
