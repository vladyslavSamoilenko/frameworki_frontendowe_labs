import { useParams } from "react-router";
import useFetch from "../../data/Hooks/useFetch";

export default function PostCommentsPage() {
  const { id } = useParams();

  const { data: post, loading: lp } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );
  const { data: comments = [], loading: lc } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${id}/comments`
  );

  if (lp || lc) return <div className="container py-3">Loading…</div>;
  if (!post) return <div className="container py-3">Not found</div>;

  return (
    <div className="container py-3">
      {/* заголовок сторінки – назва/текст поста */}
      <h3 className="mb-2">{post.title}</h3>
      <p className="text-muted">{post.body}</p>

      <h5 className="mt-4">Comments ({comments.length})</h5>
      <ul className="list-group">
        {comments.map((c) => (
          <li key={c.id} className="list-group-item">
            <div className="fw-semibold">{c.name}</div>
            <div className="small text-muted mb-1">{c.email}</div>
            <div>{c.body}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
