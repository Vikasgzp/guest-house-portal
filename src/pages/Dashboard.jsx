// function Dashboard() {
//   return (
//     <div>
//       <h2>Dashboard</h2>
//       <p>Overview of guest house occupancy and revenue will appear here.</p>
//     </div>
//   );
// }

// export default Dashboard;

// src/pages/Dashboard.jsx
import { useRooms } from "../api/rooms";
import { useGuests } from "../api/guests";
import { useBookings } from "../api/bookings";

function Dashboard() {
  const { data: rooms } = useRooms();
  const { data: guests } = useGuests();
  const { data: bookings } = useBookings();

  const totalRooms = rooms?.length ?? 0;
  const totalGuests = guests?.length ?? 0;
  const totalBookings = bookings?.length ?? 0;
  const occupancy =
    totalRooms > 0
      ? Math.round(
          (rooms.filter((r) => r.status === "occupied").length / totalRooms) *
            100
        )
      : 0;
  const revenue =
    bookings?.reduce((sum, b) => sum + (b.totalPrice || 0), 0) ?? 0;

  return (
    <div className="page">
      <div className="page__header">
        <h2>Dashboard</h2>
        <p>Overview of NITJ College Guest House.</p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Total rooms</h3>
          <p style={{ fontSize: "1.6rem", fontWeight: 600 }}>{totalRooms}</p>
        </div>
        <div className="card">
          <h3>Registered guests</h3>
          <p style={{ fontSize: "1.6rem", fontWeight: 600 }}>{totalGuests}</p>
        </div>
        <div className="card">
          <h3>Bookings</h3>
          <p style={{ fontSize: "1.6rem", fontWeight: 600 }}>{totalBookings}</p>
        </div>
        <div className="card">
          <h3>Occupancy</h3>
          <p style={{ fontSize: "1.6rem", fontWeight: 600 }}>{occupancy}%</p>
        </div>
        <div className="card">
          <h3>Total revenue (fake)</h3>
          <p style={{ fontSize: "1.6rem", fontWeight: 600 }}>₹{revenue}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
