import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/ui/Sidebar";

export default function Dashboard() {
  return (
    <div className="h-screen w-screen flex bg-white">
      <Sidebar />
      <div className="h-full overflow-y-scroll w-full bg-gray-50">
        <Outlet />
      </div>
    </div>
  );
}
