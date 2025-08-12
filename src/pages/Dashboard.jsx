import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import MobileNav from "../components/MobileNav";
import MainFirstComponent from "../components/MainFirstComponent";
import { Outlet, useLocation } from "react-router-dom";

const Dashboard = () => {
  const [slide, setSlide] = useState(false);
  const location = useLocation();
  const pathname = location.pathname.split("/");

  const [show, setShow] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    console.log(pathname?.[pathname.length - 1])
    setActive(pathname?.[pathname.length - 1]);
  }, [location]);

  return (
    <div className="flex flex-col md:flex-row h-auto md:h-screen">
      {/* Sidebar Section */}
      <div
        className={`${
          slide ? "md:w-[5%]" : "md:w-1/4"
        } shadow-lg md:h-screen transform transition-all duration-500 ease-in-out`}
      >
        <Sidebar
          slide={slide}
          setSlide={setSlide}
          active={active}
          setActive={setActive}
        />
        <MobileNav
          show={show}
          setShow={setShow}
          active={active}
          setActive={setActive}
        />
      </div>

      {/* Main Container Section */}
      <div
        className={`w-full ${slide ? "md:w-[95%]" : "md:w-3/4"} ${
          show ? "pointer-events-none opacity-0" : "opacity-100"
        } transform transition-all duration-500 ease-in-out`}
      >
        <div className="scrollbar-hidden h-screen flex flex-col md:mx-4">
          {/* Upper Content */}
          <div className="flex flex-col md:gap-5 scrollbar-hidden mx-5 my-3 lg:mx-0">
            <MainFirstComponent />
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
