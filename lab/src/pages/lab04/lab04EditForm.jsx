import { useContext, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import AppContext from "../../data/AppContext";

export default function Lab4EditForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, dispatch } = useContext(AppContext);

  const person = useMemo(
    () => items.find(p => String(p.id) === String(id)),
    [items, id]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      birthDate: "",
      url: "",
      photo: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    if (person) {
      reset({
        name: person.name ?? "",
        email: person.email ?? "",
        phone: person.phone ?? "",
        birthDate: person.birthDate ?? "",
        url: person.url ?? "",
        photo: person.photo ?? "",
      });
    }
  }, [person, reset]);

  if (!person) return <p className="text-danger">Nie znaleziono obiektu (id: {id})</p>;

  const onSubmit = (values) => {
    dispatch({ type: "edit", id, updates: values });
    navigate("/lab04");
  };

  return (
    <div className="container" style={{ maxWidth: 720 }}>
      <div className="card shadow-sm my-4">
        <div className="card-header">
          <h5 className="mb-0">Edit person</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="row g-3">
            <input type="hidden" value={person.id} {...register("id")} />

            <div className="col-md-6">
              <label className="form-label">Name</label>
              <input
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                placeholder="Name"
                {...register("name", {
                  required: "Name is required",
                  maxLength: { value: 60, message: "Max 60 chars" },
                })}
              />
              {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                placeholder="Email"
                {...register("email", {
                  required: "Email is required",
                  maxLength: { value: 80, message: "Max 80 chars" },
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" },
                })}
              />
              {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input
                className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                placeholder="Phone"
                {...register("phone", {
                  required: "Phone is required",
                  maxLength: { value: 30, message: "Max 30 chars" },
                })}
              />
              {errors.phone && <div className="invalid-feedback">{errors.phone.message}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Birth date</label>
              <input
                type="date"
                className={`form-control ${errors.birthDate ? "is-invalid" : ""}`}
                {...register("birthDate", { required: "Birth date is required" })}
              />
              {errors.birthDate && <div className="invalid-feedback">{errors.birthDate.message}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Website URL (optional)</label>
              <input
                className={`form-control ${errors.url ? "is-invalid" : ""}`}
                placeholder="https://example.com"
                {...register("url", {
                  maxLength: { value: 200, message: "Max 200 chars" },
                  pattern: { value: /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i, message: "Invalid URL" },
                })}
              />
              {errors.url && <div className="invalid-feedback">{errors.url.message}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Photo URL (optional)</label>
              <input
                className={`form-control ${errors.photo ? "is-invalid" : ""}`}
                placeholder="https://..."
                {...register("photo", {
                  maxLength: { value: 200, message: "Max 200 chars" },
                  pattern: { value: /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i, message: "Invalid URL" },
                })}
              />
              {errors.photo && <div className="invalid-feedback">{errors.photo.message}</div>}
            </div>

            <div className="col-12 d-flex gap-2 mt-2">
              <button disabled={isSubmitting} className="btn btn-primary" type="submit">
                Save
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => navigate("/lab04")}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-outline-warning ms-auto"
                onClick={() => reset()}
                disabled={!isDirty}
                title="Reset to loaded values"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
