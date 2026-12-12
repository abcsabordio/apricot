import { Text, View, StyleSheet, Pressable, TextInput } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>Wallet</Text>
      <Text style={styles.total}>0</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter amount"
        keyboardType="number-pad"
      />
      <View style={styles.buttonRow}>
        <Pressable style={styles.button} accessibilityRole="button">
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>

        <Pressable style={[styles.button, styles.deduct]} accessibilityRole="button">
          <Text style={styles.buttonText}>Deduct</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },

  name: {
    fontSize: 20,
  },

  total: {
    fontSize: 48,
    fontWeight: "bold",
  },

  input: {
    width: "200",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10
  },

  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },

  button: {
    backgroundColor: "green",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },

  buttonText: {
    color: "white",
  },

  deduct: {
    backgroundColor: "red",
  },
});
