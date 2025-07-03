import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { Dropdown } from "react-native-element-dropdown";

const DUMMY_DATA = [
  { label: "No Preference", value: "No Preference" },
  { label: "Italian", value: "Italian" },
  { label: "Chinese", value: "Chinese" },
  { label: "Indian", value: "Indian" },
];

interface SelectProps {
  value: string;
  setValue: (value: string) => void;
  label: string;
}

const Select = ({ value, setValue, label }: SelectProps) => {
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
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        data={DUMMY_DATA}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        searchPlaceholder="Search..."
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
};
export default function Find() {
  const [cuisine, setCuisine] = useState("No Preference");
  return (
    <View style={{ padding: 10 }}>
      <ScrollView horizontal>
        <Select value={cuisine} setValue={setCuisine} label="Cuisine" />
        <Select value={cuisine} setValue={setCuisine} label="Cuisine" />
        <Select value={cuisine} setValue={setCuisine} label="Cuisine" />
        <Select value={cuisine} setValue={setCuisine} label="Cuisine" />
        <Select value={cuisine} setValue={setCuisine} label="Cuisine" />
      </ScrollView>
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
  placeholderStyle: {
    fontSize: 14,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
  },
});
