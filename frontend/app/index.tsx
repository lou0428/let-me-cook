import { Link, useRouter } from "expo-router";
import { Text, View, Button } from "react-native";
import { Formik } from "formik";
import { EmailInput, PasswordInput } from "@/components/FormInput";
import { User } from "@/api/types";

/** Login page */
export default function Index() {
  const router = useRouter();

  function handleLogin(values: User) {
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
        {(form) => (
          <>
            <EmailInput form={form} />
            <PasswordInput form={form} />

            <Button
              //@ts-ignore the type of handleSubmit is not what it says
              onPress={form.handleSubmit}
              title="Login"
            />
          </>
        )}
      </Formik>

      <View>
        <Text>Don't have an account? </Text>
        <Link href="/register">Register</Link>
      </View>
    </View>
  );
}
