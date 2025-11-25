// src/pages/Guests.jsx
import { useState } from "react";
import { useGuests, useCreateGuest, useDeleteGuest } from "../api/guests";

function Guests() {
  const { data: guests, isLoading, isError } = useGuests();
  const { mutate: addGuest, isPending: isAdding } = useCreateGuest();
  const { mutate: removeGuest, isPending: isDeleting } = useDeleteGuest();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    category: "Faculty Guest",
    department: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    addGuest(formData, {
      onSuccess: () => {
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          category: "Faculty Guest",
          department: "",
        });
      },
    });
  }

  if (isLoading) return <p>Loading guests...</p>;
  if (isError) return <p>Failed to load guests.</p>;

  return (
    <div className="page">
      <div className="page__header">
        <h2>Guests</h2>
        <p>Manage guest profiles for the college guest house.</p>
      </div>

      <section className="card">
        <h3>Add new guest</h3>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Phone
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option>Faculty Guest</option>
              <option>Parent</option>
              <option>Alumni</option>
              <option>Speaker</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            Department / Relation
            <input
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="e.g., CSE, ECE, Convocation"
            />
          </label>

          <button className="btn" type="submit" disabled={isAdding}>
            {isAdding ? "Adding..." : "Add guest"}
          </button>
        </form>
      </section>

      <section className="card">
        <h3>All guests</h3>
        {guests.length === 0 ? (
          <p>No guests yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Full name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Category</th>
                <th>Dept / Relation</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {guests.map((guest) => (
                <tr key={guest.id}>
                  <td>{guest.id}</td>
                  <td>{guest.fullName}</td>
                  <td>{guest.email}</td>
                  <td>{guest.phone}</td>
                  <td>{guest.category}</td>
                  <td>{guest.department}</td>
                  <td>
                    <button
                      className="btn btn--small"
                      onClick={() => removeGuest(guest.id)}
                      disabled={isDeleting}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default Guests;
