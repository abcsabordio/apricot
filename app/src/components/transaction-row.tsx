import { StyleSheet, Text, View } from "react-native";

import type { Transaction } from "@/transactions";

export const kinds = {
  add: { label: "Add", icon: "+", background: "#1b7f3b", foreground: "#fff", amount: "#1b7f3b" },
  deduct: { label: "Deduct", icon: "−", background: "#c62828", foreground: "#fff", amount: "#c62828" },
  // Yellow text is unreadable on white, so a Set's amount uses a darker yellow.
  set: { label: "Set", icon: "=", background: "#f5c518", foreground: "#1c1c1e", amount: "#856200" },
};

type Props = {
  transaction: Transaction;
  totalBefore: number;
};

export function TransactionRow({ transaction, totalBefore }: Props) {
  const { amount, description } = transaction;
  const kind = kinds[transaction.kind];

  const details = [description];
  if (transaction.kind === "set") {
    details.unshift(`${totalBefore.toLocaleString()} → ${(totalBefore + amount).toLocaleString()}`);
  }
  const subtitle = details.filter(Boolean).join(" · ");

  return (
    <View style={styles.row}>
      <View style={[styles.icon, { backgroundColor: kind.background }]}>
        <Text style={[styles.iconText, { color: kind.foreground }]}>{kind.icon}</Text>
      </View>
      <View style={styles.text}>
        <Text style={styles.name}>{transaction.name || kind.label}</Text>
        {subtitle !== "" && <Text style={styles.description}>{subtitle}</Text>}
      </View>
      <Text style={[styles.amount, { color: kind.amount }]}>
        {amount < 0 ? "−" : "+"}
        {Math.abs(amount).toLocaleString()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },

  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  iconText: {
    fontSize: 20,
    fontWeight: "600",
  },

  text: {
    flex: 1,
    gap: 2,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1c1c1e",
  },

  description: {
    fontSize: 14,
    color: "#636366",
  },

  amount: {
    fontSize: 16,
    fontWeight: "600",
    fontVariant: ["tabular-nums"],
  },
});
