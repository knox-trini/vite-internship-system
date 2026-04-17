import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../SideBar";
import NavBar from "../Navbar";

const MainLayout = () => {
  return (
    <div className="flex h-screen bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <SideBar/>
      <main className="flex-1 overflow-hidden">
        <NavBar />
        <div className="h-full overflow-y-auto">
          <Outlet/>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;