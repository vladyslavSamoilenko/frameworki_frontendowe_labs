import React, { useState, useCallback } from "react";
import MyContainer from "../components/lab03/MyContainer";
import ProfileCard from "../components/lab03/ProfileCard";


const initialPeople = [
  { id: 1, name: "Ala",    email: "ala@example.com",    phone: "500-111-111", birthDate: "2000-01-01", rating: 0, selected: false },
  { id: 2, name: "Ela",    email: "ela@example.com",    phone: "500-222-222", birthDate: "1999-02-14", rating: 1, selected: true  },
  { id: 3, name: "Karol",  email: "karol@example.com",  phone: "500-333-333", birthDate: "1998-05-20", rating: 2, selected: false },
  { id: 4, name: "Ola",    email: "ola@example.com",    phone: "500-444-444", birthDate: "2001-09-10", rating: 0, selected: false },
  { id: 5, name: "Monika", email: "monika@example.com", phone: "500-555-555", birthDate: "1997-12-12", rating: 3, selected: false },
  { id: 6, name: "Robert", email: "robert@example.com", phone: "500-666-666", birthDate: "1996-03-08", rating: 1, selected: false },
];

export default function Lab3Page() {
  const [people, setPeople] = useState(initialPeople);


  const handleEdit = useCallback((id) => {

    alert(`Edit form (placeholder) for id=${id}`);
  }, []);

  const handleToggle = useCallback((id, nextSelected) => {
    setPeople((prev) =>
      prev.map((p) => (p.id === id ? { ...p, selected: nextSelected } : p))
    );
  }, []);

  const handleDelete = useCallback((id) => {
    setPeople((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleRate = useCallback((id, nextRating) => {
    setPeople((prev) =>
      prev.map((p) => (p.id === id ? { ...p, rating: nextRating } : p))
    );
  }, []);
  // -------------------------------------------

  return (
    <>
      <h2 className="text-center my-3">Lab 03 – Kontener Grid</h2>

        <MyContainer element={ProfileCard} data={initialPeople} />

      
    </>
  );
}
