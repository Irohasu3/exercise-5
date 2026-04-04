import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { darkTheme, lightTheme } from "../constants/theme";
import { UI } from "../constants/ui";
import { useThemeStore } from "../store/themeStore";

type FormData = {
  email: string;
  password: string;
  confirmPassword: string;
};

export default function Register() {
  const { theme } = useThemeStore();
  const currentTheme = theme === "light" ? lightTheme : darkTheme;

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  const password = watch("password");

  const onSubmit = () => {
    router.push("/setup");
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <Text style={[styles.title, { color: currentTheme.text }]}>
        Create Account
      </Text>

      <Text style={[styles.subtitle, { color: currentTheme.text }]}>
        Register to continue
      </Text>

      <View style={[styles.card, { backgroundColor: currentTheme.card }]}>
        {/* EMAIL */}
        <Controller
          control={control}
          name="email"
          rules={{
            required: "Email is required",
          }}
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

        {errors.email && (
          <Text style={styles.error}>{String(errors.email.message)}</Text>
        )}

        {/* PASSWORD */}
        <Controller
          control={control}
          name="password"
          rules={{
            required: "Password is required",
          }}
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

        {/* CONFIRM PASSWORD */}
        <Controller
          control={control}
          name="confirmPassword"
          rules={{
            required: "Confirm password is required",
            validate: (value) =>
              value === password || "Passwords do not match",
          }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Confirm Password"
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

        {errors.confirmPassword && (
          <Text style={styles.error}>
            {String(errors.confirmPassword.message)}
          </Text>
        )}

        {/* BUTTON */}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: currentTheme.primary }]}
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        {/* LINK */}
        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={[styles.link, { color: currentTheme.primary }]}>
            Already have an account? Login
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
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  link: {
    textAlign: "center",
    marginTop: 10,
  },
  error: {
    color: "red",
    marginBottom: 5,
  },
});