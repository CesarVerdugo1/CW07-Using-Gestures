import { ReactNode } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../src/styles/colors";

interface HeaderProps {
  reloadGame: () => void;
  pauseGame: () => void;
  children: ReactNode;
  isPaused: boolean;
}

export default function Header({
  children,
  reloadGame,
  pauseGame,
  isPaused,
}: HeaderProps): ReactNode {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={reloadGame}>
        <Text style={styles.buttonIcon}>↻</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={pauseGame}>
        <Text style={styles.buttonIcon}>{isPaused ? "▶" : "⏸"}</Text>
      </TouchableOpacity>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 0.05,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderColor: Colors.primary,
    borderWidth: 12,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderBottomWidth: 0,
    padding: 15,
    backgroundColor: Colors.background,
  },
  buttonIcon: {
    color: Colors.primary,
    fontSize: 30,
    fontWeight: "700",
    minWidth: 35,
    textAlign: "center",
  },
});
