import React, { useContext } from "react";
import ProfileParagraph from "./ProfileParagraph";
import RatingBar from "./RatingBar";
import AppContext from "../../data/AppContext";
import { useNavigate } from "react-router";
import useAppDispatch from "../../data/Hooks/useAppDispatch.js";

export default function ProfileCard({
  id, name, email, phone, birthDate,
  rating = 0, check = false
}) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <strong>Profil użytkownika</strong>
        <RatingBar
          rate={rating}
          allowClear
          onChange={(val) => dispatch({ type: "rateSet", id, value: val })}
        />
      </div>

      <div className="card-body">
        <h5 className="card-title d-flex align-items-center gap-2 mb-3">
          <span className="fw-semibold">{name || "—"}</span>
          {check && <span className="badge text-bg-success">Selected</span>}
        </h5>

        <ul className="list-group list-group-flush">
          <ProfileParagraph label="Imię" title={name} />
          <ProfileParagraph label="Email" title={email} />
          <ProfileParagraph label="Telefon" title={phone} />
          <ProfileParagraph label="Data urodzin" title={birthDate} />
        </ul>
      </div>

      <div className="card-footer d-flex align-items-center">
        <div className="btn-group" role="group" aria-label="Akcje">
        <button className="btn btn-primary btn-sm" onClick={() => navigate(`/lab04/edit/${id}`)}>
            Edit
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => dispatch({ type: "rate", id, rating })}
          >
            Rate +
          </button>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => dispatch({ type: "delete", id })}
          >
            Delete
          </button>
        </div>

        <div className="form-check ms-auto">
          <input
            className="form-check-input"
            type="checkbox"
            id={`check-${id}`}
            checked={!!check}
            onChange={(e) => dispatch({ type: "check", id, value: e.target.checked })}
          />
          <label className="form-check-label" htmlFor={`check-${id}`}>Check</label>
        </div>
      </div>
    </div>
  );
}
