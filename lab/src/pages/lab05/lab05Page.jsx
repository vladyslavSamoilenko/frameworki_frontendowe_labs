import { useEffect, useMemo, useReducer } from "react";
import { Link } from "react-router";
import useFetch from "../../data/Hooks/useFetch";
import TableHeader from "./TableHeader";
import tableDataReducer from "../../data/tableDataReducer";

export default function Lab5Page() {
  const { data: posts = [], loading: lp } =
    useFetch("https://jsonplaceholder.typicode.com/posts");
  const { data: users = [], loading: lu } =
    useFetch("https://jsonplaceholder.typicode.com/users");
  const { data: comments = [], loading: lc } =
    useFetch("https://jsonplaceholder.typicode.com/comments");

  const baseData = useMemo(() => {
    if (!posts?.length || !users?.length || !comments?.length) return [];
    return posts.map((p) => ({
      user: users.find((u) => u.id === p.userId) ?? null,
      post: p,
      comments: comments.filter((c) => c.postId === p.id),
    }));
  }, [posts, users, comments]);

  const [rows, dispatch] = useReducer(tableDataReducer, []);
  useEffect(() => {
    dispatch({ type: "RESET", payload: baseData });
  }, [baseData]);

  const onSortUser = (dir) => {
    if (dir === "natural") return dispatch({ type: "RESET", payload: baseData });
    if (dir === "asc") return dispatch({ type: "SORT_USER_ASC" });
    return dispatch({ type: "SORT_USER_DESC" });
  };
  const onSortComments = (dir) => {
    if (dir === "natural") return dispatch({ type: "RESET", payload: baseData });
    if (dir === "asc") return dispatch({ type: "SORT_COMMENTS_ASC" });
    return dispatch({ type: "SORT_COMMENTS_DESC" });
  };

  if (lp || lu || lc) return <div className="container py-4">Loading…</div>;
  if (!rows.length) return <div className="container py-4">No data</div>;

  return (
    <div className="container py-4">
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white border-0 pb-0">
          <h2 className="h4 mb-3">Lab05 – Posts</h2>
        </div>

        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover table-striped align-middle table-sm table-fixed table-sticky mb-0">
              {/* контроль ширини колонок */}
              <colgroup>
                <col className="col-user" />
                <col className="col-title" />
                <col className="col-comments" />
              </colgroup>

              <thead>
                <tr>
                  <TableHeader title="User" onSort={onSortUser} />
                  <th>Post title</th>
                  <TableHeader title="Comments count" onSort={onSortComments} align="end" />
                </tr>
              </thead>

              <tbody>
                {rows.map(({ post, user, comments }) => (
                  <tr key={post.id}>
                    {/* User */}
                    <td className="fw-medium">
                      {user ? (
                        <Link to={`/lab05/users/${user.id}`} className="link-underline link-underline-opacity-0">
                          {user.name}
                        </Link>
                      ) : (
                        "Unknown"
                      )}
                    </td>

                    {/* Title + body (collapse) */}
                    <td>
                      <button
                        className="btn btn-link px-0 text-start link-underline link-underline-opacity-0 fw-semibold"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#post-body-${post.id}`}
                        aria-expanded="false"
                        aria-controls={`post-body-${post.id}`}
                        style={{ whiteSpace: "normal" }}
                      >
                        <span className="text-truncate-2">{post.title}</span>
                      </button>
                      <div id={`post-body-${post.id}`} className="collapse mt-2">
                        <small className="text-muted">{post.body}</small>
                      </div>
                    </td>

                    {/* Comments count */}
                    <td className="text-end">
                      <Link
                        to={`/lab05/posts/${post.id}/comments`}
                        className="badge text-bg-secondary rounded-pill text-decoration-none"
                      >
                        {comments.length}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
