import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav>
      <Link className={location.pathname === "/" ? "active" : ""} to="/">
        Home
      </Link>{" "}
      |{" "}
      <Link className={location.pathname === "/add" ? "active" : ""} to="/add">
        Add Quote
      </Link>
    </nav>
  );
}
