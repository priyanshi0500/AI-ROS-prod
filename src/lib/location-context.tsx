"use client";

import React, { createContext, useContext, useState } from "react";
import { mockLocations } from "@/lib/mock-data";

interface LocationContextValue {
  selectedLocationId: string;
  setSelectedLocationId: (id: string) => void;
}

const LocationContext = createContext<LocationContextValue | undefined>(
  undefined
);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [selectedLocationId, setSelectedLocationId] = useState(
    mockLocations[0].id
  );

  return (
    <LocationContext.Provider
      value={{ selectedLocationId, setSelectedLocationId }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useSelectedLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error(
      "useSelectedLocation must be used within a LocationProvider"
    );
  }
  return context;
}
