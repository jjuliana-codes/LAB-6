import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HOBBIES = ["Reading", "Gaming", "Watching movies", "Cooking"];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#2f3a45" />

      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require("./assets/profile.png")}
            style={styles.avatar}
          />
          <Text style={styles.name}>Juliana Aquino</Text>
          <Text style={styles.course}>BS Information Technology</Text>
        </View>

        {/* BODY (scrollable) */}
        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.bodyContent}
          showsVerticalScrollIndicator
        >
          <Text style={styles.heading}>About Me</Text>
          <Text style={styles.paragraph}>
            Hi! I am a Third-year IT student I am interested in database management and enjoy learning how databases are designed, organized, 
            and used in different information systems. I am passionate about improving my technical skills and gaining more knowledge in the field
             of Information Technology.
          </Text>
          <Text style={styles.paragraph}>
            During my free time, I enjoy playing online games and watching movies. Playing online games helps me relax and have fun,
             while watching movies allows me to unwind and enjoy different stories and genres.
          </Text>

          <Text style={styles.heading}>Hobbies</Text>
          {HOBBIES.map((hobby) => (
            <View key={hobby} style={styles.hobbyRow}>
              <View style={styles.bullet} />
              <Text style={styles.hobbyText}>{hobby}</Text>
            </View>
          ))}

          <Text style={styles.heading}>Online Photo (uri)</Text>
          <Image
            source={{ uri: "https://picsum.photos/id/1015/400/240" }}
            style={styles.onlineImage}
          />
          <Text style={styles.caption}>Image loaded from a URL</Text>
        </ScrollView>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Juliana Aquino</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#2f3a45" },
  container: { flex: 1, backgroundColor: "#f2f2f2" },

  // Header
  header: {
    backgroundColor: "#2f3a45",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: "#ffffff",
    marginBottom: 12,
  },
  name: { fontSize: 24, fontWeight: "bold", color: "#ffffff" },
  course: { fontSize: 14, color: "#c9d1d9", marginTop: 4 },

  // Body
  body: { flex: 1 },
  bodyContent: { padding: 16 },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2f3a45",
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: { fontSize: 14, lineHeight: 21, color: "#444444", marginBottom: 8 },
  hobbyRow: { flexDirection: "row", alignItems: "center", marginVertical: 3 },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2f3a45",
    marginRight: 10,
  },
  hobbyText: { fontSize: 14, color: "#444444" },
  onlineImage: {
    width: 300,
    height: 180,
    borderRadius: 10,
    backgroundColor: "#dddddd",
    alignSelf: "center",
  },
  caption: {
    fontSize: 12,
    color: "#777777",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 12,
  },

  // Footer
  footer: {
    backgroundColor: "#2f3a45",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: { fontSize: 12, color: "#c9d1d9" },
});
