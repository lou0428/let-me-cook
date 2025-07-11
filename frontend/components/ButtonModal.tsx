import GlobalColours from "@/styles/colours";
import { PropsWithChildren, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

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
      <Pressable style={styles.button} onPress={() => setVisible(true)}>
        <Text style={styles.text}>{title}</Text>
      </Pressable>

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
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginRight: 5,
    borderRadius: 9,
    elevation: 3,
    backgroundColor: GlobalColours.lightGreen,
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: 'bold',
    letterSpacing: 0.25,
    color: "black",
  },
  background: {
    backgroundColor: "rgba(1, 1, 1, 0.2)",
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    width: "100%",
    height: "18%",
    backgroundColor: "white",
    borderRadius: 8,
    padding: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
});
