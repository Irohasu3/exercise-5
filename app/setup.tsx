import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Setup() {
  const { control, handleSubmit } = useForm();

  const onSubmit = () => {
    router.push("/home");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account Setup</Text>

      <Controller
        control={control}
        name="photo"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Profile Photo URL"
            style={styles.input}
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
            style={styles.input}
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
            style={styles.input}
            value={value}
            onChangeText={onChange}
          />
        )}
      />

      <Button title="Finish Setup" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:"center",padding:20},
  title:{fontSize:24,marginBottom:20,textAlign:"center"},
  input:{borderWidth:1,padding:10,marginBottom:10}
});