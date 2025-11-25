import { useNavigate } from "react-router-dom";

function Topbar() {
  const navigate = useNavigate();

  function handleLogout() {
    // later: clear auth; for now just go to login
    navigate("/login");
  }

  return (
    <header className="topbar">
      <h1 className="topbar__title">College Guest House Management</h1>
      <button className="btn btn--small" onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
}

export default Topbar;
