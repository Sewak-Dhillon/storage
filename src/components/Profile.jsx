import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import useFetchFIleData from "../utils/useFetchFIleData";
import { RollbackOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

const Profile = () => {
  const { userData, spaceConsumed } = useSelector((state) => state.auth);
  const [fileInfo, fetchFileData] = useFetchFIleData(userData.id);

  console.log(spaceConsumed);

  useEffect(() => {
    fetchFileData();
  }, []);
  return (
    <div className="w-[90%] min-h-[500px] mt-10 bg-indigo-200 mx-auto drop-shadow-xl rounded-xl p-6 relative flex flex-col justify-evenly ">
      {/* Profile Image */}
      <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6bwmHYRqZxzp7pYOQ-jsVIeKOwR8GkOTPgaFTdusfP-c11TVyTpeKo3NFc5xnz7R4JU8&usqp=CAU"
          alt="Profile"
          className="w-36 h-36 rounded-full border-4 border-white shadow-md"
        />
      </div>

      {/* Profile Details */}
      <div className="text-center mt-10">
        <h1 className="text-xl font-semibold text-gray-800">
          {userData.user_metadata.fname} {userData.user_metadata.lname}
        </h1>
        <p className="text-gray-500">{userData.user_metadata.member_type}</p>
      </div>

      {/* Stats */}
      <div className="flex justify-evenly mt-6 text-center gap-4 md:flex-row items-center flex-col">
        <div>
          <p className="text-lg font-semibold text-gray-800">
            {spaceConsumed ?? 0} MB
          </p>
          <p className="text-gray-500 text-sm">Total space consumed</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-800">
            {userData.user_metadata.storage} MB
          </p>
          <p className="text-gray-500 text-sm">Total Space</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-800">
            {fileInfo.length}
          </p>
          <p className="text-gray-500 text-sm">Total Files Uploaded</p>
        </div>
      </div>

      {/* Show More Button */}
      <Link
        to={"/dashboard"}
        className=" flex mt-6 text-xs gap-3 md:text-lg items-center justify-center text-center"
      >
        <button className="px-4 py-2 bg-indigo-500 text-white rounded-full shadow-md hover:bg-indigo-600 transition">
          <RollbackOutlined /> Go to Home
        </button>
      </Link>
    </div>
  );
};

export default Profile;
