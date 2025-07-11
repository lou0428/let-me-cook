import { Link, useRouter } from "expo-router";
import { Text, View, Button } from "react-native";
import { Formik } from "formik";
import {
  EmailInput,
  FormInput,
  nonEmpty,
  PasswordInput,
  Submit,
} from "@/components/FormInput";
import { LoginResponse, User, UserFull } from "@/api/types";
import { useApi } from "@/hooks/useApi";
import { GlobalContext } from "@/context/global";
import { useContext } from "react";
import { setItemAsync } from "expo-secure-store";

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
        Register
      </Text>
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
        <Text>Already have an account? </Text>
        <Link href="/" dismissTo>
          Login
        </Link>
      </View>
    </View>
  );
}
