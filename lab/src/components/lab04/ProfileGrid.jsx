// src/components/lab04/ProfileGrid.jsx
import { useContext } from "react";
import AppContext from "../../data/AppContext";
import ProfileCard from "./ProfileCard";

export default function ProfileGrid({ columns = 3 }) {
  const { items } = useContext(AppContext); // тепер з Context
  const cols = Math.max(1, Number(columns) || 1);

  return (
    <div className={`row row-cols-1 row-cols-md-${cols} g-4`}>
      {items.map((p) => (
        <div className="col" key={p.id}>
          {/* Розкидаємо всі поля; ProfileCard уже бере dispatch з контексту */}
          <ProfileCard {...p} />
        </div>
      ))}
    </div>
  );
}
