import { GlobalContext } from "@/context/global";
import { useContext, useEffect, useState } from "react";
import { Button, Text, View } from "react-native";

/**
 * Page the user is directed to when they finish scanning so they can manually adjust the
 * ingredients and choose whether to update or replace.
 */
export default function ScanResult() {
  const { scanningResult } = useContext(GlobalContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    scanningResult?.then((result) => {
      setLoading(false);
    });
  }, []);

  return (
    <View>
      <Text>Scan Result Adjustment</Text>
      <Button title="Replace" />
      <Button title="Update" />
    </View>
  );
}
