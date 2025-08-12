import React, { useEffect, useState } from "react";
import useFetchFIleData from "../utils/useFetchFIleData";
import { useSelector } from "react-redux";
import { supabase } from "../../../docs/src/config";
import ModalComponent from "./ModalComponent";

const MainThirdComponent = ({ setView }) => {
  const { userData } = useSelector((state) => state.auth);
  const [active, setActive] = useState(0);
  const [fileInfo, fetchFileData] = useFetchFIleData(userData.id);
  const [suggestion, setSuggestion] = useState([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fileUrl, setFileUrl] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [filePath, setFilePath] = useState("");
  const docs = [
    {
      uri: fileUrl,
      fileType: type,
    },
  ];

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleDownload = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.storage
        .from("files")
        .download(filePath);
      if (error) throw error;
      if (data) {
        const fileUrl = URL.createObjectURL(data);

        const link = document.createElement("a");
        link.href = fileUrl;
        link.download = filePath.split("/").pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log("File downloaded successfully!");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setIsModalOpen(false);
      setSearch("")
    }
  };

  useEffect(() => {
    setView((prev) => {
      if (active === 0) return true;
      else return false;
    });
  }, [active]);

  const handleClick = () => {
    fetchFileData();
  };

  useEffect(() => {
    if (search.length <= 0) {
      setSuggestion([]);
    } else if (fileInfo) {
      const suggest = fileInfo.filter((item) =>
        item.file_name.toLowerCase().includes(search)
      );
      setSuggestion(suggest);
    }
  }, [search]);

  return (
    <div className="flex flex-col md:flex-row justify-between items-center">
      <div className="flex relative h-10 bg-gray-200 rounded-full p-1">
        {/* Buttons */}
        {["List View", "Grid View"].map((label, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`text-black md:text-sm lg:text-lg font-semibold px-3 rounded-full ${
              active === index ? "bg-white" : ""
            } transition-all ease-in-out duration-500`}
          >
            {label}
          </button>
        ))}

        {/* Sliding Background */}
        <div
          className="absolute bg-blue-500 rounded transition-all duration-300"
          style={{
            transform: `translateX(${active * 120}px)`,
            zIndex: -1,
          }}
        ></div>
      </div>
      <div className="relative w-full my-5 md:my-0 md:w-[25%] ">
        <div className="flex relative items-center z-50">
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
            value={search}
            onClick={handleClick}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border-2 border-gray-300 px-8 py-2 rounded-full outline-none focus:bg-gray-100"
            placeholder="Search..."
          />
        </div>
        {suggestion.length > 0 ? (
          <div className="w-full drop-shadow-lg rounded-b-xl bg-gray-300 z-40 text-black absolute top-4 pt-[27px]">
            {suggestion.map((item, index) => (
              <p
                key={index}
                onClick={() => {
                  const temp = item.file_url.split(".");
                  setFileUrl(item.file_url);
                  setType(temp[temp.length - 1]);
                  setFilePath(item.file_path);
                  showModal();
                }}
                className="px-8 py-2 cursor-pointer  border-b-2 hover:text-indigo-500 "
              >
                {item?.file_name}
              </p>
            ))}
          </div>
        ) : null}
      </div>

      <ModalComponent loading={loading} handleCancel={handleCancel} handleDownload={handleDownload} docs={docs} fileUrl={fileUrl} isModalOpen={isModalOpen} type={type} />
    </div>
  );
};

export default MainThirdComponent;
