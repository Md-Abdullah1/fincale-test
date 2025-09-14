import React, { useState } from "react";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import Dashboard from "./components/dashboard";

const App = () => {
  const [activeTab, setActiveTab] = useState("accessControl");
  return (
    <div className=" min-h-screen w-full bg-white">
      <div className="header w-full h-[8vh] bg-transparent">
        <Navbar />
      </div>
      <div className="main-container flex h-[90vh] w-full">
        <div className="sidebar-container  w-[7%]">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={(e) => {
              setActiveTab(e);
            }}
          />
        </div>
        <div className="dashboard-container  w-full">
          <Dashboard user={"Admin"} activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
};

export default App;
