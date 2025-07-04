import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { Dropdown } from "react-native-element-dropdown";

interface SelectProps {
  value: string;
  setValue: (value: string) => void;
  label: string;
  data: { label: string; value: string }[];
}

export default function Select({ value, setValue, label, data }: SelectProps) {
  const [isFocus, setIsFocus] = useState(false);

  const Label = () => {
    if (value || isFocus) {
      return (
        <Text style={[styles.label, isFocus && { color: "blue" }]}>
          {label}
        </Text>
      );
    }
    return null;
  };

  return (
    <View style={styles.select}>
      <Label />
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        data={data}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          setValue(item.value);
          setIsFocus(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  select: {
    backgroundColor: "white",
    padding: 5,
    paddingTop: 12,
  },
  dropdown: {
    height: 50,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    width: 150,
  },
  label: {
    position: "absolute",
    backgroundColor: "white",
    left: 15,
    top: 4,
    zIndex: 999,
    paddingHorizontal: 6,
    fontSize: 12,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
  },
});
