// src/components/lab04/MyContainer.jsx
import React, { useContext } from "react";
import AppContext from "../../data/AppContext";
import useData from "../../data/Hooks/useData.js";

export default function MyContainer({
  element: Element,
  colProps = { lg: 4, md: 6, sm: 12, xs: 12 },
}) {
  const items = useData();

  const colCls = "col-12 col-sm-12 col-md-6 col-lg-4";

  return (
    <div className="container my-4">
      <div className="row g-4">
        {items.map((item) => (
          <div className={colCls} key={item.id}>
            <Element {...item} /> {/* НЕ передаємо dispatch */}
          </div>
        ))}
      </div>
    </div>
  );
}
