import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { darkTheme, lightTheme } from "../constants/theme";
import { UI } from "../constants/ui";
import { useAuthStore } from "../store/authStore";
import { useThemeStore } from "../store/themeStore";

export default function Setup() {
  const { control, handleSubmit } = useForm();
  const completeSetup = useAuthStore((state) => state.completeSetup);

  const { theme } = useThemeStore();
  const currentTheme = theme === "light" ? lightTheme : darkTheme;

  const onSubmit = (data: any) => {
    completeSetup(data);
    router.replace("/home");
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={[styles.card, { backgroundColor: currentTheme.card }]}>
        
        <Text style={[styles.title, { color: currentTheme.text }]}>
          Account Setup
        </Text>

        <Controller
          control={control}
          name="photo"
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Profile Photo URL"
              placeholderTextColor="#888"
              style={[styles.input, { borderColor: currentTheme.border, color: currentTheme.text }]}
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        <Controller
          control={control}
          name="firstName"
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="First Name"
              placeholderTextColor="#888"
              style={[styles.input, { borderColor: currentTheme.border, color: currentTheme.text }]}
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        <Controller
          control={control}
          name="lastName"
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Last Name"
              placeholderTextColor="#888"
              style={[styles.input, { borderColor: currentTheme.border, color: currentTheme.text }]}
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        <TouchableOpacity
          style={[styles.button, { backgroundColor: currentTheme.primary }]}
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={styles.buttonText}>Finish Setup</Text>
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
    gap: UI.gap,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: UI.radius,
  },

  button: {
    height: UI.buttonHeight,
    borderRadius: UI.radius,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});