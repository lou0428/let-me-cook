import { Link, useRouter } from "expo-router";
import { Text, View, Button } from "react-native";
import { Formik } from "formik";
import { EmailInput, FormInput, PasswordInput } from "@/components/FormInput";
import { UserFull } from "@/api/types";

export default function Register() {
  const router = useRouter();

  function handleRegister(values: UserFull) {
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
        onSubmit={handleRegister}
        initialValues={{ email: "", password: "", name: "" }}
      >
        {(form) => (
          <>
            <EmailInput form={form} />
            <PasswordInput form={form} />
            <FormInput name="name" label="Name" form={form} />

            <Button
              //@ts-ignore the type of handleSubmit is not what it says
              onPress={form.handleSubmit}
              title="Register"
            />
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
