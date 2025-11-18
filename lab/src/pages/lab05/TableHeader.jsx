import { useId } from "react";

export default function TableHeader({ title, onSort }) {
  const id = useId();

  return (
    <th className="align-middle">
      <div className="dropdown">
        <button
          className="btn btn-sm btn-success dropdown-toggle"
          type="button"
          id={id}
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          {title}
        </button>
        <ul className="dropdown-menu" aria-labelledby={id}>
          <li>
            <button className="dropdown-item" onClick={() => onSort("asc")}>
              Ascending order
            </button>
          </li>
          <li>
            <button className="dropdown-item" onClick={() => onSort("desc")}>
              Descending order
            </button>
          </li>
          <li>
            <button className="dropdown-item" onClick={() => onSort("natural")}>
              Natural order
            </button>
          </li>
        </ul>
      </div>
    </th>
  );
}
