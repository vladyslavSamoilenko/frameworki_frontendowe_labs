import { Outlet } from "react-router";
import { useReducer } from "react";

import AppContext from "../data/AppContext";
import AppReducer from "../data/AppReducer";
import { data } from "../module-data.js"; // named export

export default function Lab4ProviderLayout() {
  const [state, appDispatch] = useReducer(AppReducer, data); // state — масив

  return (
    <AppContext.Provider value={{ items: state, dispatch: appDispatch }}>
      <Outlet />
    </AppContext.Provider>
  );
}
