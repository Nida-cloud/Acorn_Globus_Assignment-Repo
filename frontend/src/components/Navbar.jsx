import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-4 bg-gray-900 text-white flex justify-between">
      <h1 className="font-bold text-xl">Sports Facility</h1>

      <div className="space-x-4">
        <Link to="/">Book</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}
