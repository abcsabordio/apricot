import { Text, View, StyleSheet, Pressable, TextInput } from "react-native";
import { useState } from "react";

export default function Index() {
  const [amount, setAmount] = useState("");
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");

  function getValidAmount() {
    const value = Number(amount);
    if (value === 0) {
      setError("Enter an amount above 0");
      return null;
    }
    return value;
  }

  function handleAdd() {
    const value = getValidAmount();
    if (value === null) return;

    setTotal(total + value);
    setAmount("");
    setError("");
  }

  function handleDeduct() {
    const value = getValidAmount();
    if (value === null) return;
    if (value > total) {
      setError("Not enough money in Wallet");
      return;
    }

    setTotal(total - value);
    setAmount("");
    setError("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>Wallet</Text>
      <Text style={styles.total}>{total.toLocaleString()}</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter amount"
        keyboardType="number-pad"
        value={amount}
        onChangeText={(text) => setAmount(text.replace(/[^0-9]/g, ""))}
        maxLength={12}
      />
      {error !== "" && (
        <Text style={styles.error} accessibilityRole="alert">{error}</Text>
      )}
      <View style={styles.buttonRow}>
        <Pressable style={styles.button} accessibilityRole="button" onPress={handleAdd}>
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.deduct]} accessibilityRole="button" onPress={handleDeduct}>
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
    width: 200,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10
  },

  error: {
    color: "red",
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
