// src/pages/Bookings.jsx
import { useState } from "react";
import StatusBadge from "../components/ui/StatusBadge";
import { useSettings } from "../api/settings";
import BookingDetails from "../components/ui/BookingDetails";
import {
  useBookings,
  useCreateBooking,
  useDeleteBooking,
} from "../api/bookings";
import { useRooms } from "../api/rooms";
import { useGuests } from "../api/guests";

function Bookings() {
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const { data: settings } = useSettings();

  const { data: bookings, isLoading, isError } = useBookings();
  const { data: rooms } = useRooms();
  const { data: guests } = useGuests();
  const { mutate: addBooking, isPending: isAdding } = useCreateBooking();
  const { mutate: removeBooking, isPending: isDeleting } = useDeleteBooking();

  const [formData, setFormData] = useState({
    roomId: "",
    guestId: "",
    checkInDate: "",
    checkOutDate: "",
    status: "booked",
    isPaid: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function calculateNightsAndPrice(data) {
    const checkIn = new Date(data.checkInDate);
    const checkOut = new Date(data.checkOutDate);
    const diffMs = checkOut - checkIn;
    const numNights = diffMs > 0 ? diffMs / (1000 * 60 * 60 * 24) : 1;

    const room = rooms?.find((r) => r.id === Number(data.roomId));
    const totalPrice = room ? room.pricePerNight * numNights : 0;

    return { numNights, totalPrice };
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (
      !formData.roomId ||
      !formData.guestId ||
      !formData.checkInDate ||
      !formData.checkOutDate
    )
      return;

    const { numNights, totalPrice } = calculateNightsAndPrice(formData);

    addBooking(
      {
        ...formData,
        roomId: Number(formData.roomId),
        guestId: Number(formData.guestId),
        numNights,
        totalPrice,
      },
      {
        onSuccess: () => {
          setFormData({
            roomId: "",
            guestId: "",
            checkInDate: "",
            checkOutDate: "",
            status: "booked",
            isPaid: false,
          });
        },
      }
    );
  }

  if (isLoading) return <p>Loading bookings...</p>;
  if (isError) return <p>Failed to load bookings.</p>;

  return (
    <div className="page">
      <div className="page__header">
        <h2>Bookings</h2>
        <p>Manage guest house room bookings.</p>
      </div>

      <section className="card">
        <h3>Create new booking</h3>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Room
            <select
              name="roomId"
              value={formData.roomId}
              onChange={handleChange}
              required
            >
              <option value="">Select room</option>
              {rooms?.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.number} ({room.type})
                </option>
              ))}
            </select>
          </label>

          <label>
            Guest
            <select
              name="guestId"
              value={formData.guestId}
              onChange={handleChange}
              required
            >
              <option value="">Select guest</option>
              {guests?.map((guest) => (
                <option key={guest.id} value={guest.id}>
                  {guest.fullName} ({guest.category})
                </option>
              ))}
            </select>
          </label>

          <label>
            Check-in date
            <input
              type="date"
              name="checkInDate"
              value={formData.checkInDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Check-out date
            <input
              type="date"
              name="checkOutDate"
              value={formData.checkOutDate}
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
              <option value="booked">Booked</option>
              <option value="checked-in">Checked-in</option>
              <option value="checked-out">Checked-out</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </label>

          <label className="checkbox">
            <input
              type="checkbox"
              name="isPaid"
              checked={formData.isPaid}
              onChange={handleChange}
            />
            Payment received
          </label>

          <button className="btn" type="submit" disabled={isAdding}>
            {isAdding ? "Creating..." : "Create booking"}
          </button>
        </form>
      </section>

      <section className="card">
        <h3>All bookings</h3>
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Guest</th>
                <th>Room</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Nights</th>
                <th>Status</th>
                <th>Total (₹)</th>
                <th>Paid</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => {
                const room = rooms?.find((r) => r.id === booking.roomId);
                const guest = guests?.find((g) => g.id === booking.guestId);

                return (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{guest?.fullName}</td>
                    <td>{room ? room.number : "-"}</td>
                    <td>{booking.checkInDate}</td>
                    <td>{booking.checkOutDate}</td>
                    <td>{booking.numNights}</td>
                    <td>
                      {booking.status === "booked" && (
                        <StatusBadge variant="neutral">Booked</StatusBadge>
                      )}
                      {booking.status === "checked-in" && (
                        <StatusBadge variant="success">Checked-in</StatusBadge>
                      )}
                      {booking.status === "checked-out" && (
                        <StatusBadge variant="warning">Checked-out</StatusBadge>
                      )}
                      {booking.status === "cancelled" && (
                        <StatusBadge variant="danger">Cancelled</StatusBadge>
                      )}
                    </td>
                    <td>{booking.totalPrice}</td>
                    <td>
                      {booking.isPaid ? (
                        <StatusBadge variant="success">Paid</StatusBadge>
                      ) : (
                        <StatusBadge variant="warning">Unpaid</StatusBadge>
                      )}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "0.3rem" }}>
                        <button
                          className="btn btn--small"
                          type="button"
                          onClick={() => setSelectedBookingId(booking.id)}
                        >
                          View
                        </button>
                        <button
                          className="btn btn--small"
                          onClick={() => removeBooking(booking.id)}
                          disabled={isDeleting}
                          type="button"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>

      {selectedBookingId && (
        <div style={{ marginTop: "1.2rem" }}>
          <BookingDetails
            booking={bookings.find((b) => b.id === selectedBookingId)}
            rooms={rooms}
            guests={guests}
            settings={settings}
            onClose={() => setSelectedBookingId(null)}
          />
        </div>
      )}
    </div>
  );
}

export default Bookings;
