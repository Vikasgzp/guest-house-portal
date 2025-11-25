// src/pages/Checkin.jsx
import { useBookings, useUpdateBooking } from "../api/bookings";
import { useRooms } from "../api/rooms";
import { useGuests } from "../api/guests";
import StatusBadge from "../components/ui/StatusBadge";

function Checkin() {
  const { data: bookings, isLoading, isError } = useBookings();
  const { data: rooms } = useRooms();
  const { data: guests } = useGuests();
  const { mutate: updateBooking, isPending } = useUpdateBooking();

  if (isLoading) return <p>Loading check-ins...</p>;
  if (isError) return <p>Failed to load data.</p>;

  const activeBookings =
    bookings?.filter(
      (b) => b.status !== "checked-out" && b.status !== "cancelled"
    ) ?? [];

  function handleStatusChange(booking, newStatus) {
    updateBooking({
      id: booking.id,
      updates: { status: newStatus },
    });
  }

  function handleTogglePaid(booking) {
    updateBooking({
      id: booking.id,
      updates: { isPaid: !booking.isPaid },
    });
  }

  return (
    <div className="page">
      <div className="page__header">
        <h2>Check-in / Check-out</h2>
        <p>Manage arrivals, departures, and payments for guests.</p>
      </div>

      <section className="card">
        <h3>Active / upcoming stays</h3>

        {activeBookings.length === 0 ? (
          <p>No active bookings at the moment.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Guest</th>
                <th>Room</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Status</th>
                <th>Total (₹)</th>
                <th>Paid</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeBookings.map((booking) => {
                const room = rooms?.find((r) => r.id === booking.roomId);
                const guest = guests?.find((g) => g.id === booking.guestId);

                return (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{guest?.fullName}</td>
                    <td>{room ? room.number : "-"}</td>
                    <td>{booking.checkInDate}</td>
                    <td>{booking.checkOutDate}</td>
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
                      <div style={{ display: "flex", gap: "0.25rem" }}>
                        <button
                          className="btn btn--small"
                          onClick={() =>
                            handleStatusChange(booking, "checked-in")
                          }
                          disabled={isPending}
                        >
                          Check-in
                        </button>
                        <button
                          className="btn btn--small"
                          onClick={() =>
                            handleStatusChange(booking, "checked-out")
                          }
                          disabled={isPending}
                        >
                          Check-out
                        </button>
                        <button
                          className="btn btn--small"
                          onClick={() => handleTogglePaid(booking)}
                          disabled={isPending}
                        >
                          {booking.isPaid ? "Mark unpaid" : "Mark paid"}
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
    </div>
  );
}

export default Checkin;
