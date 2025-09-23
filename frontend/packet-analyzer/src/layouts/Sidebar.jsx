import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => (
  <aside className="w-64 bg-gray-800 text-white p-6">
    <h2 className="text-2xl font-semibold mb-6">Packet Analyzer</h2>
    <nav>
      <NavLink to="/" className="block py-2">Dashboard</NavLink>
      <NavLink to="/logs" className="block py-2">Logs</NavLink>
      <NavLink to="/settings" className="block py-2">Settings</NavLink>
    </nav>
  </aside>
);

export default Sidebar;
