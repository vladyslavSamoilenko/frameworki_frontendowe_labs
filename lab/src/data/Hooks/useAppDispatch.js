import { useContext } from "react";
import AppContext from "../../data/AppContext";
export default function useAppDispatch() {
  return useContext(AppContext).dispatch;
}
