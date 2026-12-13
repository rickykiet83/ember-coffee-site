"use client";

import { createContext, useContext, useState } from "react";

// The coffees a visitor has added to their enquiry. The product cards add
// and remove them, and the enquiry form shows and sends them.
type EnquiryCoffees = {
  coffees: string[];
  toggle: (name: string) => void;
  remove: (name: string) => void;
  clear: () => void;
};

const EnquiryCoffeesContext = createContext<EnquiryCoffees | null>(null);

export function EnquiryCoffeesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [coffees, setCoffees] = useState<string[]>([]);

  const value: EnquiryCoffees = {
    coffees,
    toggle: (name) =>
      setCoffees((current) =>
        current.includes(name)
          ? current.filter((coffee) => coffee !== name)
          : [...current, name]
      ),
    remove: (name) =>
      setCoffees((current) => current.filter((coffee) => coffee !== name)),
    clear: () => setCoffees([]),
  };

  return (
    <EnquiryCoffeesContext.Provider value={value}>
      {children}
    </EnquiryCoffeesContext.Provider>
  );
}

export function useEnquiryCoffees() {
  const context = useContext(EnquiryCoffeesContext);
  if (!context) {
    throw new Error("useEnquiryCoffees must be used inside EnquiryCoffeesProvider");
  }
  return context;
}
