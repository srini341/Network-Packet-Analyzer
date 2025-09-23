import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

const AppLayout = () => (
  <div className="flex min-h-screen bg-gray-100">
    <Sidebar />
    <div className="flex flex-col flex-1">
      <Header />
      <main className="p-6 flex-1">
        <Outlet />
      </main>
    </div>
  </div>
);

export default AppLayout;
