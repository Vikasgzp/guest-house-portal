import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__logo">🏨</span>
        <span>Guest House NITJ</span>
      </div>

      <nav className="sidebar__nav">
        <NavLink to="/dashboard" className="sidebar__link">
          Dashboard
        </NavLink>
        <NavLink to="/bookings" className="sidebar__link">
          Bookings
        </NavLink>
        <NavLink to="/rooms" className="sidebar__link">
          Rooms
        </NavLink>
        <NavLink to="/guests" className="sidebar__link">
          Guests
        </NavLink>
        <NavLink to="/checkin" className="sidebar__link">
          Check-in / Check-out
        </NavLink>
        <NavLink to="/settings" className="sidebar__link">
          Settings
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
