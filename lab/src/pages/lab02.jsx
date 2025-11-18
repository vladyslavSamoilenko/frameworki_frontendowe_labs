
import { useParams, Link } from "react-router";
import { data as people } from "../module-data.js";

export default function Lab02() {
  const { id } = useParams();

  if (!id) {
    return (
      <div className="container py-4">
        <h1>Brak parametru</h1>
        <p>Podaj identyfikator w ścieżce, np. <code>/lab02/3</code>.</p>
        <Link to="/home" className="btn btn-outline-secondary">← Wróć do listy</Link>
      </div>
    );
  }

  // 2) простий пошук (порівнюємо як рядки)
  const person = people.find(p => String(p.id) === String(id));

  if (!person) {
    return (
      <div className="container py-4">
        <h1>Nie znaleziono</h1>
        <p>Osoba o <code>id={id}</code> nie istnieje.</p>
        <Link to="/home" className="btn btn-outline-secondary">← Wróć do listy</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1>Profil</h1>
      <p><strong>ID:</strong> {person.id}</p>
      <p><strong>Imię i nazwisko:</strong> {person.firstName} {person.lastName}</p>
      {person.email && <p><strong>Email:</strong> {person.email}</p>}
      {person.jobTitle && <p><strong>Stanowisko:</strong> {person.jobTitle}</p>}
      <Link to="/home" className="btn btn-primary">← Wróć</Link>
    </div>
  );
}
