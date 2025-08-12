import { ShoppingCartOutlined } from "@ant-design/icons";
import React from "react";
import {Link} from "react-router-dom"
import { useSelector } from "react-redux";

const SpaceContainer = () => {
  const { userData, spaceConsumed } = useSelector((state) => state.auth);
  
  // Handle edge cases for calculations
  const totalSpace = parseFloat(userData?.user_metadata?.storage || 0);
  const consumedSpace = parseFloat(spaceConsumed || 0);
  const percentageUsed = totalSpace > 0 ? (consumedSpace / totalSpace) * 100 : 0;

  return (
    <div>
      <div className="flex w-full flex-col md:flex-row gap-3 justify-between items-center bg-gray-100 px-3 py-1 mt-2 shadow-lg border-2">
        <div>
          <p className="font-bold text-xs md:text-lg">
            Used Space:{" "}
            <span className="font-normal">
              {consumedSpace} MB out of {totalSpace} MB
            </span>
          </p>
          {/* Outer bar */}
          <div
            className="bg-indigo-500 h-2 my-1 rounded-md"
            style={{ width: "100%" }}
          >
            {/* Inner bar */}
            <div
              className="bg-white h-2 rounded-md"
              style={{
                width: `${percentageUsed}%`,
                transition: "width 0.3s ease-in-out",
              }}
            />
          </div>
        </div>
        <Link to={"subscription"} className="text-white bg-indigo-500 flex gap-1 px-3 font-semibold items-center py-1 rounded-full cursor-pointer">
          <p className="text-sm">Go Pro</p>
          <ShoppingCartOutlined className="text-xl" />
        </Link>
      </div>
    </div>
  );
};

export default SpaceContainer;
