import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { IoIosNotificationsOutline } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
const Navbar = () => {
  const [searchedValue, setSearhedValue] = useState("");
  return (
    <div className="navbar-wrapper flex h-full justify-between items-center px-2">
      <div className="logo-div">
        <span className=" text-gray-700 text-xl font-bold">Logo</span>
      </div>
      <div className="searchbar-wrapper flex justify-center items-center w-fit ">
        <div className="select-box-div w-[180px] h-8 border border-gray-400 rounded-l">
          <select
            name="category"
            id="category"
            className="w-full h-full text-gray-700"
          >
            <option value="category" className=" text-gray-600">
              category
            </option>
          </select>
        </div>
        <div className=" w-[180px] flex justify-center items-center h-8 border border-gray-400 rounded-l ">
          <input
            type="text"
            className="w-full h-full px-2 "
            placeholder="search"
            value={searchedValue}
            onChange={(e) => setSearhedValue(e.target.value)}
          />
          <div className="search-icon px-2 ">
            <IoSearchOutline color="gray" />
          </div>
        </div>
      </div>
      <div className="profile-setting flex jusify-center items-center gap-2">
        <div className="search-icon px-2 ">
          <IoIosNotificationsOutline color="gray" />
        </div>
        <div className="search-icon px-2 ">
          <CgProfile color="gray"/>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
