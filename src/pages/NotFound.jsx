import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="center">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/dashboard" className="btn">
        Go to dashboard
      </Link>
    </div>
  );
}

export default NotFound;
