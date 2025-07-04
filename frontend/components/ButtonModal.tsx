import { PropsWithChildren, useState } from "react";
import { StyleSheet, Button, Modal, Text, View, Pressable } from "react-native";

type Props = PropsWithChildren<{
  title: string;
}>;

/**
 * Button that opens a modal
 */
export default function ButtonModal({ title, children }: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button title={title} onPress={() => setVisible(true)} />
      <Modal
        transparent={true}
        visible={visible}
        animationType="fade"
        onRequestClose={() => setVisible(false)}
        statusBarTranslucent={true}
      >
        <Pressable
          style={styles.background}
          onPress={(event) =>
            // Only close if background pressed, not anything else
            event.target === event.currentTarget && setVisible(false)
          }
        >
          <View style={styles.modal}>
            <Text style={styles.title}>{title}</Text>
            {children}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  background: {
    backgroundColor: "rgba(1, 1, 1, 0.2)",
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    width: "100%",
    height: "50%",
    backgroundColor: "white",
    padding: 10,
  },
  title: {
    fontSize: 20,
  },
});
