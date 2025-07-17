import { LoginResponse, User, UserFull } from "@/api/types";
import {
  EmailInput,
  FormInput,
  nonEmpty,
  PasswordInput,
  Submit,
} from "@/components/FormInput";
import { GlobalContext } from "@/context/global";
import { useApi } from "@/hooks/useApi";
import { Link, useRouter } from "expo-router";
import { setItemAsync } from "expo-secure-store";
import { Formik } from "formik";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import GlobalColours from "../styles/colours";

export default function Register() {
  const router = useRouter();
  const { setUuid } = useContext(GlobalContext);
  const apiRegister = useApi<UserFull, {}>("/auth/register", "POST");
  const apiLogin = useApi<User, LoginResponse>("/auth/login", "POST");

  async function handleRegister(values: UserFull) {
    await apiRegister(values);
    const { session_token } = await apiLogin(values);
    setUuid(session_token);
    setItemAsync("session_token", session_token);
    router.push("/profile");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Register</Text>
      <Formik
        onSubmit={handleRegister}
        initialValues={{ email: "", password: "", name: "" }}
        validate={nonEmpty}
      >
        {(form) => (
          <>
            <EmailInput form={form} />
            <PasswordInput form={form} />
            <FormInput name="name" label="Name" form={form} />

            <Submit form={form}>Register</Submit>
          </>
        )}
      </Formik>

      <View>
        <Text style={styles.subtext}>Already have an account? </Text>
        <Link style={styles.loginLink} href="/" dismissTo>
          Login
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: GlobalColours.lightGreen,
    width: "95%",
    alignSelf: "center",
    borderRadius: 18,
  },
  header: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 10,
    color: GlobalColours.darkGreen,
  },
  subtext: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 16,
  },
  loginLink: {
    color: GlobalColours.green,
    textAlign: "center",
    marginTop: 3,
    fontWeight: "bold",
    fontSize: 16,
  },
});
