import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";

const Dashboard = (props) => {
  const [data, setData] = useState({
    role: "",
    type: "",
    category: [],
    subcategory: [],
  });

  const handleUpdate = (e) => {
    const { name, value } = e.target;
  };
  const handleSearch = () => {};
  return (
    <div className="w-full h-full flex flex-col gap-5 p-3">
      <div className="navigations-dummy flex gap-2 items-center">
        {" "}
        <span className="text-[#3A6CE8] text-sm ">Home</span>{" "}
        <span className="text-sm text-gray-400">&gt;</span>
        <span className="text-[#3A6CE8] text-sm ">{props?.user}</span>
        <span className="text-sm text-gray-400">&gt;</span>
        <span className="text-gray-500 text-sm ">{props?.activeTab}</span>
      </div>
      <div className="w-full h-full flex flex-col shadow-2xl bg-transparent  rounded-4">
        <div className="dashboard-header-wrapper">
          <span className="text-l font-semibold text-gray-400">
            Maintain Role Level Access Control
          </span>
        </div>
        <div className="divider w-full h-[2px] bg-gray-700"> </div>
        <div className="criteria  bg-sky-200 w-[100%] rounded-xl mt-10 p-2 gap-5">
          <span className="text-gray-500">Search Criteria </span>
          <form
            action=""
            onSubmit={handleSearch}
            className="flex  flex-col justify-between items-center gap-5"
          >
            <div className="fields-container flex justify-between items-center gap-5">
              <div className="fields ">
                <label htmlFor="role">Role</label>
                <div className=" w-[180px] flex justify-center items-center h-8 border border-gray-400 rounded-l ">
                  <input
                    type="text"
                    className="w-full h-full px-2 "
                    value={data?.role}
                    name="role"
                    onChange={handleUpdate}
                  />
                  <div className="search-icon px-2 ">
                    <IoSearchOutline color="gray" />
                  </div>
                </div>
              </div>
              <div className="fields">
                <label htmlFor="role">Access Control Type</label>
                <div className=" w-[180px] flex justify-center items-center h-8 border border-gray-400 rounded-l ">
                  <input
                    type="text"
                    className="w-full h-full px-2 "
                    placeholder="search"
                    value={data?.type}
                    name="type"
                    onChange={handleUpdate}
                  />
                  <div className="search-icon px-2 ">
                    <IoSearchOutline color="gray" />
                  </div>
                </div>
              </div>
              <div className="fields">
                <label htmlFor="role">case category</label>
                <div className=" w-[180px] flex justify-center items-center h-8 border border-gray-400 rounded-l ">
                  <input
                    type="text"
                    className="w-full h-full px-2 "
                    value={data?.role}
                    name="role"
                    onChange={handleUpdate}
                  />
                  <div className="search-icon px-2 ">
                    <IoSearchOutline color="gray" />
                  </div>
                </div>
              </div>
            </div>

            <button type="submit"> Search</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
