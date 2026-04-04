import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { darkTheme, lightTheme } from "../constants/theme";
import { UI } from "../constants/ui";
import { useThemeStore } from "../store/themeStore";

export default function Home() {
  const { theme, toggleTheme } = useThemeStore();
  const currentTheme = theme === "light" ? lightTheme : darkTheme;

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={[styles.card, { backgroundColor: currentTheme.card }]}>
        
        <Text style={[styles.title, { color: currentTheme.text }]}>
          Welcome 🎉
        </Text>

        <Text style={[styles.subtitle, { color: currentTheme.text }]}>
          You are now logged in to the Quiz App
        </Text>

        {/* ACTION BUTTON */}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: currentTheme.primary }]}
          onPress={() => router.replace("/login")}
        >
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>

        {/* THEME TOGGLE */}
        <TouchableOpacity onPress={toggleTheme}>
          <Text style={[styles.link, { color: currentTheme.primary }]}>
            Switch Theme
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: UI.padding,
  },

  card: {
    padding: 25,
    borderRadius: UI.radius,
    alignItems: "center",
    gap: UI.gap,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 10,
  },

  button: {
    height: UI.buttonHeight,
    width: "100%",
    borderRadius: UI.radius,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  link: {
    marginTop: 10,
    fontWeight: "500",
  },
});