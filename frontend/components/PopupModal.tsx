import { PropsWithChildren } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

type Props = PropsWithChildren<{
  title: string;
  visible: boolean;
  onClose: () => void;
}>;

export default function PopupModal({ title, children, visible, onClose }: Props) {
  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent={true}
    >
      <Pressable
        style={styles.background}
        onPress={(event) =>
          event.target === event.currentTarget && onClose()
        }
      >
        <View style={styles.modal}>
          <Text style={styles.title}>{title}</Text>
          {children}
        </View>
      </Pressable>
    </Modal>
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
    height: "25%",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
});
