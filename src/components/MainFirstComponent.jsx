import React, { useEffect, useState } from "react";
import { Breadcrumb } from "antd";
import { FilterOutlined, SettingOutlined } from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const MainFirstComponent = () => {
  const location = useLocation();
  const [breadcrumb, setBreadcrumb] = useState([]);
  const { userData } = useSelector((state) => state.auth);
  const item = [
    {
      title: "Home",
      href: "/dashboard",
    },
    {
      title: <span className="text-indigo-500"> Subscription</span>,
      href: "dashboard/subscription",
      className: "",
    },
    {
      title: <span className="text-indigo-500"> Contact Us</span>,
      href: "dashboard/contact",
      className: "",
    },
    {
      title: <span className="text-indigo-500"> Profile</span>,
      href: "dashboard/profile",
      className: "",
    },
    {
      title: <span className="text-indigo-500"> Setting</span>,
      href: "dashboard/setting",
      className: "",
    },
    {
      title: <span className="text-indigo-500"> Tasks</span>,
      href: "dashboard/tasks",
      className: "",
    },
    {
      title: <span className="text-indigo-500"> Chats</span>,
      href: "dashboard/chats",
      className: "",
    },
  ];

  useEffect(() => {
    setBreadcrumb(() => {
      const temp = item.filter((path) => location.pathname.includes(path.href));
      return temp;
    });
  }, [location]);

  return (
    <div className="flex justify-between py-2">
      <div className="flex gap-3 items-center justify-center font-semibold ">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-8 px-1 py-1 bg-indigo-200 rounded-full"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
          />
        </svg>{" "}
        <div className="text-gray-400"> {">"}</div>
        <Breadcrumb separator=">" items={breadcrumb} />
      </div>

      <div className="hidden md:flex gap-4 items-center ">
        <div className="relative group">
          {/* Filter icon */}
          <FilterOutlined className="text-2xl text-gray-500 cursor-pointer" />

          {/* Dropdown */}
          <div className="hidden group-hover:block text-white absolute right-3 w-[150px] transition-all duration-300 ease-in-out z-50">
            <p className="px-2 py-3 bg-indigo-400 hover:bg-indigo-300 border-b-2 hover:text-black cursor-pointer">
              Recently Uploaded
            </p>
            <p className="px-2 py-3 bg-indigo-400 hover:bg-indigo-300 hover:text-black cursor-pointer">
              Based on File Size
            </p>
          </div>
        </div>

        <Link to={"setting"}>
          <SettingOutlined className="text-2xl text-gray-500 cursor-pointer hover:animate-spin" />
        </Link>

        <Link to={"profile"} className="relative">
          <img
            src={userData.user_metadata.profile_url}
            alt=""
            className="w-7 cursor-pointer rounded-full h-7"
          />
        </Link>
      </div>
    </div>
  );
};

export default MainFirstComponent;
