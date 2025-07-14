import { FormikValues } from "formik";
import { FormInputProps } from "./FormInput";
import { Dropdown } from "react-native-element-dropdown";

interface Props<T extends FormikValues> extends FormInputProps<T> {
  options: string[];
}

export function SingleDropdown<T extends FormikValues>({
  form,
  label,
  name,
  options,
}: Props<T>) {
  const data = options.map((item) => ({ value: item }));
  const onChange = form.handleChange(name);

  return (
    <Dropdown
      data={data}
      search
      maxHeight={300}
      labelField="value"
      valueField="value"
      placeholder={label}
      searchPlaceholder={`Search ${label}...`}
      value={form.values[name]}
      onChange={(item) => {
        onChange(item.value);
      }}
    />
  );
}
