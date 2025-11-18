import React, { useReducer } from "react";
import AppReducer from "../../data/AppReducer";

export default function MyContainer({
  element: Element,
  data = [],
  colProps = { lg: 4, md: 6, sm: 12, xs: 12 },
}) {
  const [items, dispatch] = useReducer(AppReducer, data);

  const colCls =
    "col-12 col-sm-12 col-md-6 col-lg-4"; // 3 kolumny na lg, 2 na md

  return (
    <div className="container my-4">
      <div className="row g-4">
        {items.map((item) => (
          <div className={colCls} key={item.id}>
            <Element {...item} dispatch={dispatch} />
          </div>
        ))}
      </div>
    </div>
  );
}
