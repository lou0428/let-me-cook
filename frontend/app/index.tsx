import { useRouter } from "expo-router";
import { Text, TextInput, View, StyleSheet, Button } from "react-native";
import { Formik } from "formik";

/** Login page */
export default function Index() {
  const router = useRouter();

  function handleLogin(values: { email: string; password: string }) {
    console.log(values);
    router.replace("/home");
  }

  return (
    <View>
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          textAlign: "center",
          marginTop: 20,
        }}
      >
        Login
      </Text>
      <Formik
        onSubmit={handleLogin}
        initialValues={{ email: "", password: "" }}
      >
        {({ handleSubmit, handleChange, values, handleBlur }) => (
          <>
            <TextInput
              style={styles.input}
              placeholder="Email"
              autoComplete="email"
              inputMode="email"
              onChangeText={handleChange("email")}
              onBlur={handleBlur("email")}
              value={values.email}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              autoComplete="current-password"
              secureTextEntry
              onChangeText={handleChange("password")}
              onBlur={handleBlur("password")}
              value={values.password}
            />
            <Button onPress={handleSubmit} title="Login" />
          </>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    color: "black",
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    margin: 12,
    paddingLeft: 10,
    borderRadius: 5,
  },
});
