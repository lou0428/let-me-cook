import { Button, Text, View } from "react-native";

/**
 * Page the user is directed to when they finish scanning so they can manually adjust the
 * ingredients and choose whether to update or replace.
 */
export default function ScanResult() {
  return (
    <View>
      <Text>Scan Result Adjustment</Text>
      <Button title="Replace" />
      <Button title="Update" />
    </View>
  );
}
