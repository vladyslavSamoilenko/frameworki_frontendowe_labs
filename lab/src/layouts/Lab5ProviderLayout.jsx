// src/layouts/Lab5ProviderLayout.jsx
import { Outlet } from "react-router";
import AppProvider from "./AppProvider.jsx";

export default function Lab5ProviderLayout() {
  return (
    <AppProvider>
      <Outlet />
    </AppProvider>
  );
}
