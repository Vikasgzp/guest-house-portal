// src/components/ui/BookingDetails.jsx

function BookingDetails({ booking, rooms, guests, settings, onClose }) {
  if (!booking) return null;

  const room = rooms?.find((r) => r.id === booking.roomId);
  const guest = guests?.find((g) => g.id === booking.guestId);

  const baseAmount = booking.totalPrice || 0;
  const taxPercent = settings?.taxPercent ?? 0;
  const taxAmount = Math.round((baseAmount * taxPercent) / 100);
  const grandTotal = baseAmount + taxAmount;

  return (
    <div className="card booking-details">
      <div className="booking-details__header">
        <h3>Booking details / Bill</h3>
        <button className="btn btn--small" type="button" onClick={onClose}>
          Close
        </button>
      </div>

      <div className="booking-details__section">
        <div>
          <h4>Guest</h4>
          <p>{guest?.fullName}</p>
          <p style={{ fontSize: "0.85rem", color: "#6b7280" }}>
            {guest?.category} {guest?.department && `• ${guest.department}`}
          </p>
          <p style={{ fontSize: "0.85rem", color: "#6b7280" }}>
            {guest?.email} • {guest?.phone}
          </p>
        </div>

        <div>
          <h4>Room</h4>
          <p>
            Room {room?.number} ({room?.type})
          </p>
          <p style={{ fontSize: "0.85rem", color: "#6b7280" }}>
            ₹{room?.pricePerNight} per night
          </p>
        </div>
      </div>

      <div className="booking-details__section">
        <div>
          <h4>Stay</h4>
          <p>
            {booking.checkInDate} → {booking.checkOutDate}
          </p>
          <p style={{ fontSize: "0.85rem", color: "#6b7280" }}>
            Nights: {booking.numNights}
          </p>
          <p style={{ fontSize: "0.85rem", color: "#6b7280" }}>
            Status: {booking.status}
          </p>
        </div>

        <div>
          <h4>Payment</h4>
          <p>Base amount: ₹{baseAmount}</p>
          <p>
            Tax ({taxPercent}%): ₹{taxAmount}
          </p>
          <p style={{ fontWeight: 600, marginTop: "0.3rem" }}>
            Grand total: ₹{grandTotal}
          </p>
          <p
            style={{
              fontSize: "0.85rem",
              color: booking.isPaid ? "#16a34a" : "#b91c1c",
              marginTop: "0.1rem",
            }}
          >
            {booking.isPaid ? "Payment received" : "Payment pending"}
          </p>
        </div>
      </div>

      <p
        style={{
          marginTop: "0.7rem",
          fontSize: "0.8rem",
          color: "#9ca3af",
        }}
      >
        *This is a simple generated summary for internal use only.
      </p>
    </div>
  );
}

export default BookingDetails;
