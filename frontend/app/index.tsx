import { Link, useRouter } from "expo-router";
import { Text, View, StyleSheet } from "react-native";
import { Formik } from "formik";
import {
  EmailInput,
  nonEmpty,
  PasswordInput,
  Submit,
} from "@/components/FormInput";
import { LoginResponse, User } from "@/api/types";
import { useApi } from "@/hooks/useApi";
import { useContext, useEffect } from "react";
import { GlobalContext } from "@/context/global";
import { getItemAsync, setItemAsync } from "expo-secure-store";
import GlobalColours from "../styles/colours";

/** Login page */
export default function Index() {
  const router = useRouter();
  const { setUuid } = useContext(GlobalContext);
  const apiLogin = useApi<User, LoginResponse>("/auth/login", "POST");

  // TODO: log the user out if the session token is invalid
  // TODO: Add loading screen so user doesn't see login page temporarily
  useEffect(() => {
    getItemAsync("session_token").then((token) => {
      if (token) {
        setUuid(token);
        router.push("/home");
      }
    });
  }, []);

  async function handleLogin(values: User) {
    const { session_token } = await apiLogin(values);
    setUuid(session_token);
    setItemAsync("session_token", session_token);
    router.push("/home");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Login</Text>
      <Formik
        onSubmit={handleLogin}
        initialValues={{ email: "", password: "" }}
        validate={nonEmpty}
      >
        {(form) => (
          <>
            <EmailInput form={form} />
            <PasswordInput form={form} />
            <View>
              <Submit form={form}>Login</Submit>
            </View>
          </>
        )}
      </Formik>

      <View>
        <Text style={styles.subtext}>Don't have an account? </Text>
        <Link style={styles.registerLink} href="/register">
          Register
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
  registerLink: {
    color: GlobalColours.green,
    textAlign: "center",
    marginTop: 3,
    fontWeight: "bold",
    fontSize: 16,
  },
});
