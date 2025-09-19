import React from "react";
import { Outlet } from "react-router-dom";
import Dashboard from "../components/Dashboard/Dashboard";

function Layout() {
  return (
    <div>
      {/* <Sidebar /> */}
      <Outlet />
      <Dashboard />
    </div>
  );
}

export default Layout;
