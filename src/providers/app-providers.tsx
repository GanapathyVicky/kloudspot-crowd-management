"use client";

import { createContext, useContext, type ReactNode } from "react";
import { env, type AppEnvironment } from "@/lib/env";

const AppEnvironmentContext = createContext<AppEnvironment>(env);

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AppEnvironmentContext.Provider value={env}>
      {children}
    </AppEnvironmentContext.Provider>
  );
}

export function useAppEnvironment(): AppEnvironment {
  return useContext(AppEnvironmentContext);
}
