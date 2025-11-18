import ProfileCard from "./ProfileCard";

export default function ProfileGrid({ columns = 3, items = [] }) {
  const cols = Math.max(1, Number(columns) || 1);

  return (
    <div className={`row row-cols-1 row-cols-md-${cols} g-4`}>
      {items.map((p) => (
        <div className="col" key={p.id}>
          <ProfileCard
            name={p.name}
            email={p.email}
            birthDate={p.birthDate}
            phone={p.phone}
          />
        </div>
      ))}
    </div>
  );
}
