import GlobalColours from "@/styles/colours";
import { FormikProps, FormikValues } from "formik";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
} from "react-native";

export function nonEmpty(values: object) {
  return Object.entries(values).reduce(
    (prev, [k, v]) => (v ? prev : { ...prev, [k]: `${k} is required` }),
    {},
  );
}

export interface FormInputProps<T extends FormikValues> extends TextInputProps {
  name: keyof T;
  label: string;
  form: FormikProps<T>;
}

export function FormInput<T extends FormikValues>({
  name,
  label,
  form,
  ...rest
}: FormInputProps<T>) {
  return (
    <TextInput
      {...rest}
      style={styles.input}
      placeholder={label}
      onChangeText={form.handleChange(name)}
      onBlur={form.handleBlur(name as string)}
      value={form.values[name]}
    />
  );
}

interface InputProps<T extends FormikValues> {
  form: FormikProps<T>;
}

export function EmailInput<T extends FormikValues>({ form }: InputProps<T>) {
  return (
    <FormInput
      name="email"
      label="Email"
      autoComplete="email"
      inputMode="email"
      form={form}
    />
  );
}

export function PasswordInput<T extends FormikValues>({ form }: InputProps<T>) {
  return (
    <FormInput
      name="password"
      label="Password"
      autoComplete="current-password"
      secureTextEntry
      form={form}
    />
  );
}

interface SubmitProps<T extends FormikValues> extends InputProps<T> {
  children: string;
}

export function Submit<T extends FormikValues>({
  form,
  children,
}: SubmitProps<T>) {
  return (
    <TouchableOpacity
      //@ts-ignore the type of handleSubmit is not what it says
      onPress={form.handleSubmit}
      title={children}
      disabled={form.isSubmitting || !form.isValid}
      style={styles.submitButton}
    >
      <Text style={styles.submitButtonText}>{children}</Text>
    </TouchableOpacity>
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
  submitButtonText: {
    justifyContent: "center",
    textAlign: "center",
    fontSize: 16,
    color: GlobalColours.lightGreen,
    backgroundColor: GlobalColours.darkGreen,
    padding: 10,
    borderRadius: 8,
    width: "94%",
  },
  submitButton: {
    alignItems: "center",
    paddingTop: 14,
  },
});
