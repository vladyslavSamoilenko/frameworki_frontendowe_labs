// src/pages/lab4-add.jsx
import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import AppContext from "../../data/AppContext";

export default function Lab4AddForm() {
  const { dispatch } = useContext(AppContext);
  const navigate = useNavigate();

  // локальний стан для помилок по кожному полю
  const [errs, setErrs] = useState({});
  const [sending, setSending] = useState(false);

  // валідація
  const validate = (v) => {
    const e = {};
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const urlRx = /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i;

    if (!v.name) e.name = "Name is required";
    else if (v.name.length > 60) e.name = "Max 60 characters";

    if (!v.email) e.email = "Email is required";
    else if (v.email.length > 80) e.email = "Max 80 characters";
    else if (!emailRx.test(v.email)) e.email = "Invalid email";

    if (!v.phone) e.phone = "Phone is required";
    else if (v.phone.length > 30) e.phone = "Max 30 characters";

    if (!v.birthDate) e.birthDate = "Birth date is required";

    if (v.url && (v.url.length > 200 || !urlRx.test(v.url)))
      e.url = v.url.length > 200 ? "Max 200 characters" : "Invalid URL";

    if (v.photo && (v.photo.length > 200 || !urlRx.test(v.photo)))
      e.photo = v.photo.length > 200 ? "Max 200 characters" : "Invalid URL";

    return e;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(e.currentTarget);
    const values = {
      name: (fd.get("name") || "").trim(),
      email: (fd.get("email") || "").trim(),
      phone: (fd.get("phone") || "").trim(),
      birthDate: fd.get("birthDate") || "",
      url: (fd.get("url") || "").trim(),
      photo: (fd.get("photo") || "").trim(),
    };

    const eMap = validate(values);
    setErrs(eMap);
    if (Object.keys(eMap).length) return;

    setSending(true);
    await new Promise((r) => setTimeout(r, 250)); // імітація запиту

    dispatch({
      type: "add",
      payload: {
        id: crypto.randomUUID(),
        ...values,
        rating: 0,
        check: false,
      },
    });

    setSending(false);
    form.reset(); 
    navigate("/lab04");
  };

  const invalid = (name) => (errs[name] ? "is-invalid" : "");

  return (
    <div className="container" style={{ maxWidth: 720 }}>
      <div className="card shadow-sm my-4">
        <div className="card-header">
          <h5 className="mb-0">Add person</h5>
        </div>

        <div className="card-body">
          <form onSubmit={onSubmit} noValidate className="row g-3">
            <div className="col-md-6">
              <label className="form-label" htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                placeholder="Name"
                maxLength={60}
                className={`form-control ${invalid("name")}`}
                required
              />
              {errs.name && <div className="invalid-feedback">{errs.name}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                maxLength={80}
                className={`form-control ${invalid("email")}`}
                required
              />
              {errs.email && <div className="invalid-feedback">{errs.email}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                placeholder="Phone"
                maxLength={30}
                className={`form-control ${invalid("phone")}`}
                required
              />
              {errs.phone && <div className="invalid-feedback">{errs.phone}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="birthDate">Birth date</label>
              <input
                id="birthDate"
                name="birthDate"
                type="date"
                className={`form-control ${invalid("birthDate")}`}
                required
              />
              {errs.birthDate && <div className="invalid-feedback">{errs.birthDate}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="url">Website URL (optional)</label>
              <input
                id="url"
                name="url"
                placeholder="https://example.com"
                maxLength={200}
                className={`form-control ${invalid("url")}`}
              />
              {errs.url && <div className="invalid-feedback">{errs.url}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="photo">Photo URL (optional)</label>
              <input
                id="photo"
                name="photo"
                placeholder="https://..."
                maxLength={200}
                className={`form-control ${invalid("photo")}`}
              />
              {errs.photo && <div className="invalid-feedback">{errs.photo}</div>}
            </div>

            <div className="col-12 d-flex gap-2 mt-2">
              <button disabled={sending} className="btn btn-primary" type="submit">
                {sending ? "Adding..." : "Add"}
              </button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate("/lab04")}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* маленький прев’ю, якщо введене поле photo */}
      <PhotoPreview />
    </div>
  );
}

/** Невеликий компонент-прев’ю фото (чисто косметика) */
function PhotoPreview() {
  const [src, setSrc] = useState("");
  return (
    <div className="card border-0">
      <div className="card-body">
        <label className="form-label">Preview photo URL</label>
        <input
          className="form-control"
          placeholder="Paste image URL to preview"
          onChange={(e) => setSrc(e.target.value)}
        />
        {src && (
          <div className="mt-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="preview" src={src} className="img-fluid rounded shadow-sm" />
          </div>
        )}
      </div>
    </div>
  );
}
