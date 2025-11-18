import { useParams } from "react-router";
import useFetch from "../../data/Hooks/useFetch";

export default function UserPage() {
  const { id } = useParams();
  const { data: user, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  if (loading) return <div className="container py-3">Loading…</div>;
  if (error) return <div className="container py-3">Error: {String(error)}</div>;
  if (!user) return <div className="container py-3">Not found</div>;

  return (
    <div className="container py-3">
      <h3 className="mb-3">{user.name}</h3>
      <ul className="list-group mb-3">
        <li className="list-group-item"><strong>Username:</strong> {user.username}</li>
        <li className="list-group-item"><strong>Email:</strong> {user.email}</li>
        <li className="list-group-item"><strong>Phone:</strong> {user.phone}</li>
        <li className="list-group-item"><strong>Website:</strong> {user.website}</li>
        <li className="list-group-item">
          <strong>Address:</strong>{" "}
          {user.address?.city}, {user.address?.street} {user.address?.suite}
        </li>
        <li className="list-group-item">
          <strong>Company:</strong> {user.company?.name}
        </li>
      </ul>
    </div>
  );
}
