// src/pages/Rooms.jsx
import { useState } from "react";
import { useRooms, useCreateRoom, useDeleteRoom } from "../api/rooms";
import StatusBadge from "../components/ui/StatusBadge";

function Rooms() {
  const { data: rooms, isLoading, isError } = useRooms();
  const { mutate: addRoom, isPending: isAdding } = useCreateRoom();
  const { mutate: removeRoom, isPending: isDeleting } = useDeleteRoom();

  const [formData, setFormData] = useState({
    number: "",
    type: "Single AC",
    capacity: 1,
    pricePerNight: 1000,
    status: "available",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "capacity" || name === "pricePerNight" ? Number(value) : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    addRoom(formData, {
      onSuccess: () => {
        setFormData({
          number: "",
          type: "Single AC",
          capacity: 1,
          pricePerNight: 1000,
          status: "available",
        });
      },
    });
  }

  if (isLoading) return <p>Loading rooms...</p>;
  if (isError) return <p>Failed to load rooms.</p>;

  return (
    <div className="page">
      <div className="page__header">
        <h2>Rooms</h2>
        <p>Manage guest house rooms and their pricing.</p>
      </div>

      <section className="card">
        <h3>Add new room</h3>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Room number
            <input
              name="number"
              value={formData.number}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Type
            <select name="type" value={formData.type} onChange={handleChange}>
              <option>Single AC</option>
              <option>Single Non-AC</option>
              <option>Double AC</option>
              <option>Double Non-AC</option>
              <option>Suite</option>
            </select>
          </label>

          <label>
            Capacity
            <input
              type="number"
              name="capacity"
              min="1"
              value={formData.capacity}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Price per night (₹)
            <input
              type="number"
              name="pricePerNight"
              min="0"
              value={formData.pricePerNight}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </label>

          <button className="btn" type="submit" disabled={isAdding}>
            {isAdding ? "Adding..." : "Add room"}
          </button>
        </form>
      </section>

      <section className="card">
        <h3>All rooms</h3>
        {rooms.length === 0 ? (
          <p>No rooms yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Room</th>
                <th>Type</th>
                <th>Capacity</th>
                <th>Price (₹)</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room.id}>
                  <td>{room.id}</td>
                  <td>{room.number}</td>
                  <td>{room.type}</td>
                  <td>{room.capacity}</td>
                  <td>{room.pricePerNight}</td>
                  <td>
                    {room.status === "available" && (
                      <StatusBadge variant="success">Available</StatusBadge>
                    )}
                    {room.status === "occupied" && (
                      <StatusBadge variant="danger">Occupied</StatusBadge>
                    )}
                    {room.status === "maintenance" && (
                      <StatusBadge variant="warning">Maintenance</StatusBadge>
                    )}
                  </td>

                  <td>
                    <button
                      className="btn btn--small"
                      onClick={() => removeRoom(room.id)}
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

export default Rooms;
