import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { darkTheme, lightTheme } from "../constants/theme";
import { UI } from "../constants/ui";
import { useThemeStore } from "../store/themeStore";

type FormData = {
  email: string;
  password: string;
};

export default function Login() {
  const { theme, toggleTheme } = useThemeStore();
  const currentTheme = theme === "light" ? lightTheme : darkTheme;

  const { control, handleSubmit } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    if (data.email === "admin@gmail.com" && data.password === "123456") {
      router.replace("/home");
    } else {
      alert("Invalid login");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <Text style={[styles.title, { color: currentTheme.text }]}>
        Welcome Back
      </Text>

      <Text style={[styles.subtitle, { color: currentTheme.text }]}>
        Login to continue
      </Text>

      <View style={[styles.card, { backgroundColor: currentTheme.card }]}>
        <Controller
          control={control}
          name="email"
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Email"
              placeholderTextColor="#999"
              value={value}
              onChangeText={onChange}
              style={[
                styles.input,
                {
                  backgroundColor: currentTheme.input,
                  borderColor: currentTheme.border,
                  color: currentTheme.text,
                },
              ]}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Password"
              placeholderTextColor="#999"
              secureTextEntry
              value={value}
              onChangeText={onChange}
              style={[
                styles.input,
                {
                  backgroundColor: currentTheme.input,
                  borderColor: currentTheme.border,
                  color: currentTheme.text,
                },
              ]}
            />
          )}
        />

        <TouchableOpacity
          style={[styles.button, { backgroundColor: currentTheme.primary }]}
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text style={[styles.link, { color: currentTheme.primary }]}>
            Create account
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleTheme}>
          <Text style={[styles.link, { color: currentTheme.primary }]}>
            Toggle Theme
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: UI.padding,
    justifyContent: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderRadius: UI.radius,
    gap: UI.gap,
  },
  input: {
    height: UI.inputHeight,
    borderWidth: 1,
    borderRadius: UI.radius,
    paddingHorizontal: 12,
  },
  button: {
    height: UI.buttonHeight,
    borderRadius: UI.radius,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  link: {
    textAlign: "center",
    marginTop: 10,
  },
});