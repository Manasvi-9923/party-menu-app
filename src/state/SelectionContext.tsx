// src/state/SelectionContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";
import type { Dish } from "../data/dishes";

type SelectionContextType = {
  selectedDishes: Dish[];
  toggleDishSelection: (dish: Dish) => void;
};

export const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [selectedDishes, setSelectedDishes] = useState<Dish[]>([]);

  const toggleDishSelection = (dish: Dish) => {
    setSelectedDishes(prev =>
      prev.some(d => d.id === dish.id) ? prev.filter(d => d.id !== dish.id) : [...prev, dish]
    );
  };

  const value: SelectionContextType = { selectedDishes, toggleDishSelection }; // <- value EXACTLY matches type

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
}

/** Always use this hook instead of useContext(SelectionContext) directly */
export function useSelection() {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error("useSelection must be used inside <SelectionProvider>");
  return ctx;
}
