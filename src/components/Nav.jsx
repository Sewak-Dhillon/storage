import {
  ApiOutlined,
  ContactsOutlined,
  CreditCardOutlined,
  HomeOutlined,
  MessageOutlined,
  SettingOutlined,
  UnorderedListOutlined,
  UsergroupAddOutlined,
  UserOutlined,
} from "@ant-design/icons";
import React, { useEffect } from "react";
import { Tooltip } from "antd";
import { Link, useLocation } from "react-router-dom";
const Nav = ({ slide, active, setActive }) => {
  const location = useLocation();

  return (
    <nav className={`hidden md:flex flex-col w-full mb-4`}>
      <Link
        to={"/dashboard"}
        className={`flex items-center ${
          slide ? "justify-center" : "md:justify-between justify-center"
        }  mx-auto w-full md:w-[90%]  px-2 py-3 md:rounded-full hover:bg-indigo-50 cursor-pointer ${
          active === "home" ? "active" : ""
        }`}
        onClick={() => location.pathname.includes("home") && setActive("home")}
      >
        <div className="flex items-center gap-2 ">
          <Tooltip title={"Home"} color="blue" placement="right">
            <HomeOutlined className="mx-1 text-xl" />
          </Tooltip>
          {!slide && <p className="text-md font-semibold">Home</p>}
        </div>
      </Link>
      <Link
        to={"tasks"}
        className={`flex items-center ${
          slide ? "justify-center" : "md:justify-between justify-center"
        }  mx-auto w-full md:w-[90%]   px-2 py-3  md:rounded-full hover:bg-indigo-50 cursor-pointer ${
          active === "tasks" ? "active" : ""
        }`}
        onClick={() =>
          location.pathname.includes("tasks") && setActive("tasks")
        }
      >
        <div className="flex items-center gap-2">
          <Tooltip title={"Tasks"} color="blue" placement="right">
            <UnorderedListOutlined className="mx-1 text-xl" />
          </Tooltip>
          {!slide && <p className="text-md font-semibold">Tasks</p>}
        </div>
      </Link>
      <Link
        to={"profile"}
        className={`flex items-center ${
          slide ? "justify-center" : "md:justify-between justify-center"
        }  mx-auto w-full md:w-[90%]   px-2 py-3  md:rounded-full hover:bg-indigo-50 cursor-pointer ${
          active === "user" ? "active" : ""
        }`}
        onClick={() => location.pathname.includes("user") && setActive("user")}
      >
        <div className="flex items-center gap-2">
          <Tooltip title={"Users"} color="blue" placement="right">
            <UserOutlined className="mx-1 text-xl" />
          </Tooltip>
          {!slide && <p className="text-md font-semibold">Profile</p>}
        </div>
      </Link>
      <Link
        to={"chats"}
        className={`flex items-center ${
          slide ? "justify-center" : "md:justify-between justify-center"
        }  mx-auto w-full md:w-[90%]   px-2 py-3  md:rounded-full hover:bg-indigo-50 cursor-pointer ${
          active === "chat" ? "active" : ""
        }`}
        onClick={() => location.pathname.includes("chat") && setActive("chat")}
      >
        <div className="flex items-center gap-2">
          <Tooltip title={"Chats"} color="blue" placement="right">
            <MessageOutlined className="mx-1 text-xl" />
          </Tooltip>
          {!slide && <p className="text-md font-semibold">Chats</p>}
        </div>
      </Link>
      <Link
        to={"subscription"}
        className={`flex items-center ${
          slide ? "justify-center" : "md:justify-between justify-center"
        }  mx-auto w-full md:w-[90%]   px-2 py-3  md:rounded-full hover:bg-indigo-50 cursor-pointer ${
          active === "pro" ? "active" : ""
        }`}
        onClick={() => location.pathname.includes("pro") && setActive("pro")}
      >
        <div className="flex items-center gap-2">
          <Tooltip title={"Subsciption"} color="blue" placement="right">
            <CreditCardOutlined className="mx-1 text-xl" />
          </Tooltip>
          {!slide && <p className="text-md font-semibold">Subsciption</p>}
        </div>
      </Link>
      <Link
        to={"setting"}
        className={`flex items-center ${
          slide ? "justify-center" : "md:justify-between justify-center"
        }  mx-auto w-full md:w-[90%]   px-2 py-3  md:rounded-full hover:bg-indigo-50 cursor-pointer ${
          active === "setting" ? "active" : ""
        }`}
        onClick={() =>
          location.pathname.includes("setting") && setActive("setting")
        }
      >
        <div className="flex items-center gap-2">
          <Tooltip title={"Settings"} color="blue" placement="right">
            <SettingOutlined className="mx-1 text-xl" />
          </Tooltip>
          {!slide && <p className="text-md font-semibold">Settings</p>}
        </div>
      </Link>
      <Link
        to={"contact"}
        className={`flex items-center ${
          slide ? "justify-center" : "md:justify-between justify-center"
        }  mx-auto w-full md:w-[90%]   px-2 py-3  md:rounded-full hover:bg-indigo-50 cursor-pointer ${
          active === "contact" ? "active" : ""
        }`}
        onClick={() =>
          location.pathname.includes("contact") && setActive("contact")
        }
      >
        <Link to={"contact"} className="flex items-center gap-2">
          <Tooltip title={"Help & Support"} color="blue" placement="right">
            <ContactsOutlined className="mx-1 text-xl" />
          </Tooltip>
          {!slide && <p className="text-md font-semibold">Help & Support</p>}
        </Link>
      </Link>
    </nav>
  );
};

export default Nav;
