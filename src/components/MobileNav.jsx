import {
  CloseOutlined,
  ContactsOutlined,
  CreditCardOutlined,
  HomeOutlined,
  LogoutOutlined,
  MenuOutlined,
  MessageOutlined,
  SettingOutlined,
  UnorderedListOutlined,
  UsergroupAddOutlined,
  UserOutlined,
} from "@ant-design/icons";
import React from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../../docs/src/config";
import { logout } from "../../../docs/src/redux/authSlice";
import { toast } from "react-toastify";

const MobileNav = ({ show, setShow, active, setActive }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      else {
        dispatch(logout());
        toast.success("Successfully logged out");
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="relative">
      {/* Navbar */}
      <div
        className={`md:hidden w-[100vw] flex relative md:flex-col md:h-screen items-center justify-between`}
      >
        <Link to={"/dashboard"} className="flex gap-1 items-center justify-start p-2">
          <div className="text-2xl font-bold w-[32px] h-[32px] text-center text-white bg-gradient-to-br from-indigo-300 to-indigo-600 rounded-[12px]">
            D
          </div>
          <p className="font-bold text-2xl my-auto">docs</p>
        </Link>

        <div onClick={() => setShow((prev) => !prev)}>
          {!show ? (
            <MenuOutlined className="text-xl w-[32px] h-[32px] text-center cursor-pointer md:hidden" />
          ) : (
            <CloseOutlined className="text-xl w-[32px] h-[32px] text-center cursor-pointer md:hidden" />
          )}
        </div>

        <div
          className={`absolute ${
            show ? "opacity-100 translate-y-60" : "opacity-0 -translate-y-full"
          } transform transition-all text-white duration-500 ease-in-out flex shadow-xl flex-col items-center justify-center gap-4 w-full bg-indigo-500`}
        >
          {/* Menu items */}
          <Link
            to={"/dashboard"}
            className={`flex items-center justify-center hover:bg-indigo-100 hover:text-black w-full py-2 ${
              active === "home" ? "activeSmall" : ""
            }`}
            onClick={() => setActive("home")}
          >
            <HomeOutlined className="mx-1" />
            <p className="text-md font-semibold">Home</p>
          </Link>
          <Link
            to={"tasks"}
            className={`flex items-center justify-center hover:bg-indigo-100 hover:text-black w-full py-2 ${
              active === "task" ? "activeSmall" : ""
            }`}
            onClick={() => setActive("task")}
          >
            <UnorderedListOutlined className="mx-1" />
            <p className="text-md font-semibold">Tasks</p>
          </Link>
          <Link
            to={"chats"}
            className={`flex items-center justify-center hover:bg-indigo-100 hover:text-black w-full py-2 ${
              active === "chat" ? "activeSmall" : ""
            }`}
            onClick={() => setActive("chat")}
          >
            <MessageOutlined className="mx-1" />
            <p className="text-md font-semibold">Chats</p>
          </Link>
          <Link
            to={"profile"}
            className={`flex items-center justify-center hover:bg-indigo-100 hover:text-black w-full py-2 ${
              active === "user" ? "activeSmall" : ""
            }`}
            onClick={() => setActive("user")}
          >
            <UserOutlined className="mx-1" />
            <p className="text-md font-semibold">Profile</p>
          </Link>
          <Link
            to={"subscription"}
            className={`flex items-center justify-center hover:bg-indigo-100 hover:text-black w-full py-2 ${
              active === "pro" ? "activeSmall" : ""
            }`}
            onClick={() => setActive("pro")}
          >
            <CreditCardOutlined className="mx-1" />
            <p className="text-md font-semibold">Subscription</p>
          </Link>
          <Link
            to={"contact"}
            className={`flex items-center justify-center hover:bg-indigo-100 hover:text-black w-full py-2 ${
              active === "contact" ? "activeSmall" : ""
            }`}
            onClick={() => setActive("contact")}
          >
            <ContactsOutlined className="mx-1" />
            <p className="text-md font-semibold">Contact</p>
          </Link>
          <Link
            to={"setting"}
            className={`flex items-center justify-center hover:bg-indigo-100 hover:text-black w-full py-2 ${
              active === "setting" ? "activeSmall" : ""
            }`}
            onClick={() => setActive("setting")}
          >
            <SettingOutlined className="mx-1" />
            <p className="text-md font-semibold">Setting</p>
          </Link>
          <div
            className="flex items-center justify-center hover:bg-indigo-100 hover:text-black w-full py-2"
            onClick={handleLogout}
          >
            <LogoutOutlined className="mx-1" />
            <p className="text-md font-semibold">Logout</p>
          </div>
          {/* Repeat the above <div> for more menu items */}
        </div>
      </div>
    </div>
  );
};

export default MobileNav;
