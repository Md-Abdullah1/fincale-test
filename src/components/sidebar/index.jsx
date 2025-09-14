import React from "react";
import { FaGreaterThan } from "react-icons/fa6";
import { CiCirclePlus } from "react-icons/ci";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { FaComputer } from "react-icons/fa6";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { MdOutlineSavedSearch } from "react-icons/md";

const Sidebar = (props) => {
  return (
    <div className="bg-[#3A6CE8] h-full w-full p-2 py-10 flex flex-col gap-5 justify-start items-center">
      <div
        className={` nav-links p-[10px] cursor-pointer ${
          props?.activeTab == "home" ? "bg-blue-800" : ""
        }`}
        onClick={() => {
          props.setActiveTab("home");
        }}
      >
        <FaGreaterThan color="white" />
      </div>
      <div
        className={` nav-links p-[10px] cursor-pointer ${
          props?.activeTab == "daahboard" ? "bg-blue-800" : ""
        }`}
        onClick={() => {
          props.setActiveTab("daahboard");
        }}
      >
        <MdOutlineSpaceDashboard color="white" />
      </div>
      <div
        className={` nav-links p-[10px] cursor-pointer ${
          props?.activeTab == "config" ? "bg-blue-800" : ""
        }`}
        onClick={() => {
          props.setActiveTab("config");
        }}
      >
        <FaComputer color="white" />
      </div>
      <div
        className={` nav-links p-[10px] cursor-pointer ${
          props?.activeTab == "addNew" ? "bg-blue-800" : ""
        }`}
        onClick={() => {
          props.setActiveTab("addNew");
        }}
      >
        <CiCirclePlus color="white" />
      </div>
      <div
        className={` nav-links p-[10px] cursor-pointer ${
          props?.activeTab == "accessControl" ? "bg-blue-800" : ""
        }`}
        onClick={() => {
          props.setActiveTab("accessControl");
        }}
      >
        <MdOutlineAdminPanelSettings color="white" />
      </div>
      <div
        className={` nav-links p-[10px] cursor-pointer ${
          props?.activeTab == "searchUser" ? "bg-blue-800" : ""
        }`}
        onClick={() => {
          props.setActiveTab("searchUser");
        }}
      >
        <MdOutlineSavedSearch color="white" />
      </div>
    </div>
  );
};

export default Sidebar;
