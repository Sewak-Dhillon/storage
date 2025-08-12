import React, { useState } from "react";
import Nav from "./Nav";
import {
  CloseOutlined,
  LeftCircleOutlined,
  LogoutOutlined,
  WarningFilled,
  WarningOutlined,
} from "@ant-design/icons";

import { useDispatch, useSelector } from "react-redux";

import { Button, Modal, Tooltip } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../../docs/src/config";
import { logout } from "../../../docs/src/redux/authSlice";
import { toast } from "react-toastify";

const Sidebar = ({ slide, setSlide, active, setActive }) => {
  const { userData } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const showModal = () => {
    setOpen(true);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  const handleLogout = async () => {
    try {
      setConfirmLoading(true);
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      else {
        dispatch(logout());
        toast.success("Successfully logged out");
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setConfirmLoading(false);
      setOpen(false);
    }
  };
  return (
    <div
      className={`hidden md:flex relative md:flex-col md:h-screen items-center ${
        slide
          ? "md:items-center justify-evenly"
          : "md:items-start justify-around"
      }`}
    >
      <div
        className="hidden md:block absolute -right-2 top-3 "
        onClick={() => setSlide((prev) => !prev)}
      >
        <LeftCircleOutlined key="left" className="text-xl cursor-pointer" />
      </div>
      <div className="flex gap-1 items-center justify-start p-2 mx-4">
        <div className="text-2xl font-bold w-[32px] h-[32px] text-center text-white bg-gradient-to-br from-indigo-300 to-indigo-600 rounded-[12px]">
          D
        </div>
        {!slide && <p className="font-bold text-2xl my-auto">docs</p>}
      </div>

      {/* {!slide && (
        <div className="hidden md:flex relative items-center w-[90%] mx-auto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6 absolute ml-2 text-gray-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>

          <input
            type="text"
            className="w-full border-2 border-gray-300 px-8 py-2 rounded-full outline-none focus:bg-gray-100"
            placeholder="Search..."
          />
        </div>
      )} */}

      <Nav slide={slide} active={active} setActive={setActive} hide={hide} />

      {!slide && (
        <div
          className={`${
            hide ? "invisible" : "visible"
          } hidden md:block border-2 w-[90%] mx-auto rounded-lg p-1 transition-all duration-300`}
        >
          <div className="flex justify-between">
            <WarningOutlined className="mx-1 cursor-pointer bg-gray-300 text-center text-xl w-10 h-10 px-[10px] py-2 rounded-full" />
            <CloseOutlined
              onClick={() => setHide(true)}
              className="mx-1 cursor-pointer bg-gray-300 text-center text-xl w-10 h-10 px-[10px] py-2 rounded-full"
            />
          </div>
          <p className="text-sm text-gray-500 p-2">
            Enjoy unlimited access to our app with a small price montly
          </p>

          <div>
            <button
              onClick={() => setHide(true)}
              className={`text-sm mx-2 font-bold cursor-pointer`}
            >
              Dismiss
            </button>
            <Link
              to={"subscription"}
              className="text-sm mx-2 font-bold cursor-pointer text-indigo-500"
            >
              Go Pro
            </Link>
          </div>
        </div>
      )}

      {/* <hr className="hidden md:block h-0.5 bg-gray-200 w-[90%] mx-auto my-5" /> */}
      <div
        className={`hidden md:flex items-center ${
          slide ? "justify-center" : "justify-between"
        }  w-[90%] mx-auto`}
      >
        {!slide && (
          <div className="flex items-center gap-1 ">
            <img
              src={userData.user_metadata.profile_url}
              alt=""
              className="w-8 rounded-full h-8"
            />

            <div>
              <p className="text-sm font-bold">
                {userData.user_metadata.fname} {userData.user_metadata.lname}
              </p>
              <p className="text-sm">{userData.user_metadata.member_type}</p>
            </div>
          </div>
        )}
        <Tooltip title={"Logout"} color="red" placement="right">
          <div onClick={showModal} className="cursor-pointer">
            <LogoutOutlined />
          </div>
        </Tooltip>
        <Modal
          title="Do you really want to logout"
          open={open}
          onOk={handleLogout}
          confirmLoading={confirmLoading}
          onCancel={handleCancel}
          footer={[
            <Button key="back" onClick={handleCancel}>
              Cancel
            </Button>,
            <Button
              key="submit"
              loading={confirmLoading}
              className="bg-red-500 text-white"
              onClick={handleLogout}
            >
              Logout
            </Button>,
          ]}
        ></Modal>
      </div>
    </div>
  );
};

export default Sidebar;
