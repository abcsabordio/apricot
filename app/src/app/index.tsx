import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { kinds, TransactionRow } from "@/components/transaction-row";
import { getActualTotal, type Transaction } from "@/transactions";

export default function Index() {
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  // Newest first.
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const total = getActualTotal(transactions);

  function record(kind: Transaction["kind"], change: number) {
    setTransactions([
      {
        kind,
        amount: change,
        name: name.trim(),
        description: description.trim(),
        date: new Date().toISOString(),
      },
      ...transactions,
    ]);
    setAmount("");
    setName("");
    setDescription("");
    setError("");
  }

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

    record("add", value);
  }

  function handleDeduct() {
    const value = getValidAmount();
    if (value === null) return;
    if (value > total) {
      setError("Not enough money in Wallet");
      return;
    }

    record("deduct", -value);
  }

  function handleSet() {
    // 0 is allowed here: a wallet can really be empty.
    if (amount === "") {
      setError("Enter the amount you have now");
      return;
    }

    record("set", Number(amount) - total);
  }

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      data={transactions}
      // shortcut: counted from the oldest, replace with UUIDs when deleting arrives (Milestone 3).
      keyExtractor={(_, index) => String(transactions.length - index)}
      renderItem={({ item, index }) => (
        <TransactionRow
          transaction={item}
          totalBefore={item.kind === "set" ? getActualTotal(transactions.slice(index + 1)) : 0}
        />
      )}
      ItemSeparatorComponent={Separator}
      ListHeaderComponent={
        <View style={styles.header}>
          <View style={styles.summary}>
            <Text style={styles.space}>Wallet</Text>
            <Text style={styles.total} numberOfLines={1} adjustsFontSizeToFit>
              {total.toLocaleString()}
            </Text>
            <Text style={styles.caption}>Actual Total</Text>
          </View>

          <TextInput
            style={[styles.input, styles.amountInput]}
            placeholder="Enter amount"
            placeholderTextColor="#6e6e73"
            keyboardType="number-pad"
            value={amount}
            onChangeText={(text) => setAmount(text.replace(/[^0-9]/g, ""))}
            maxLength={12}
          />
          <TextInput
            style={styles.input}
            placeholder="Name (optional), e.g. Food"
            placeholderTextColor="#6e6e73"
            value={name}
            onChangeText={setName}
            maxLength={40}
          />
          <TextInput
            style={styles.input}
            placeholder="Description (optional)"
            placeholderTextColor="#6e6e73"
            value={description}
            onChangeText={setDescription}
            maxLength={80}
          />
          {error !== "" && (
            <Text style={styles.error} accessibilityRole="alert">{error}</Text>
          )}
          <View style={styles.buttonRow}>
            <KindButton kind="add" onPress={handleAdd} />
            <KindButton kind="deduct" onPress={handleDeduct} />
            <KindButton kind="set" onPress={handleSet} />
          </View>

          <Text style={styles.historyTitle} accessibilityRole="header">History</Text>
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.empty}>Nothing yet. Add the money you have to get started.</Text>
      }
    />
  );
}

function KindButton({ kind, onPress }: { kind: Transaction["kind"]; onPress: () => void }) {
  const { label, background, foreground } = kinds[kind];
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: background },
        pressed && styles.buttonPressed,
      ]}
      accessibilityRole="button"
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: foreground }]}>{label}</Text>
    </Pressable>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },

  content: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  header: {
    gap: 12,
  },

  summary: {
    alignItems: "center",
    paddingVertical: 24,
  },

  space: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1c1c1e",
  },

  total: {
    fontSize: 56,
    fontWeight: "bold",
    letterSpacing: -1,
    color: "#1c1c1e",
  },

  caption: {
    fontSize: 14,
    color: "#636366",
  },

  input: {
    borderWidth: 1,
    borderColor: "#c7c7cc",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: "#1c1c1e",
  },

  amountInput: {
    fontSize: 22,
    fontWeight: "600",
  },

  error: {
    color: "#c62828",
  },

  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },

  button: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 10,
  },

  buttonPressed: {
    opacity: 0.7,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },

  historyTitle: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "bold",
    color: "#1c1c1e",
  },

  empty: {
    paddingVertical: 16,
    fontSize: 16,
    color: "#636366",
  },

  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 52,
    backgroundColor: "#c7c7cc",
  },
});
