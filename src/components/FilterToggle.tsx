// src/components/FilterToggle.tsx
import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";

type FilterType = "ALL" | "VEG" | "NON_VEG";

type Props = {
  value: FilterType;
  onChange: (val: FilterType) => void;
};

const FilterToggle: React.FC<Props> = ({ value, onChange }) => {
  return (
    <View style={styles.container}>
      <View style={styles.switchContainer}>
        <Text>Veg</Text>
        <Switch
          value={value === "VEG"}
          onValueChange={(val) => onChange(val ? "VEG" : "ALL")}
          thumbColor={value === "VEG" ? "#2ecc71" : "#ccc"}
        />
      </View>

      <View style={styles.switchContainer}>
        <Text>Non-Veg</Text>
        <Switch
          value={value === "NON_VEG"}
          onValueChange={(val) => onChange(val ? "NON_VEG" : "ALL")}
          thumbColor={value === "NON_VEG" ? "#e74c3c" : "#ccc"}
        />
      </View>
    </View>
  );
};

export default FilterToggle;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginVertical: 10,
  },
  switchContainer: {
    alignItems: "center",
  },
});
