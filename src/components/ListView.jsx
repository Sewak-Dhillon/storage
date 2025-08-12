import React, { useEffect, useState } from "react";
import { DeleteFilled, EditFilled } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { supabase } from "../../../docs/src/config";
import { toast } from "react-toastify";
import useFetchFIleData from "../utils/useFetchFIleData";
import { Button } from "antd";
import { setFileData } from "../redux/fileSlice";
import "@cyntler/react-doc-viewer/dist/index.css";
import { removeSpace } from "../redux/authSlice";
import ModalComponent from "./ModalComponent";

const ListView = () => {
  const { fileData } = useSelector((state) => state.file);
  const { userData } = useSelector((state) => state.auth);
  const [file, setFile] = useState();
  const [fileInfo, fetchFileData] = useFetchFIleData(userData.id);
  const [filePath, setFilePath] = useState("");
  const [selectedAll, setSelectedAll] = useState(false);
  const dispatch = useDispatch();
  const [selectedRows, setSelectedRows] = useState(
    Array(fileInfo && fileInfo.length).fill(false)
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fileUrl, setFileUrl] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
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
    }
  };

  const handleSelectAll = (e) => {
    const isChecked = e.target.checked;
    setSelectedAll(isChecked);
    setSelectedRows(Array(fileData.length).fill(isChecked));
  };

  const handleRowSelect = (index) => {
    const updatedRows = [...selectedRows];
    updatedRows[index] = !updatedRows[index];
    setSelectedRows(updatedRows);

    const allSelected = updatedRows.every(Boolean);
    setSelectedAll(allSelected);
  };

  const handleOk = async (id) => {
    try {
      const { data, error } = await supabase
        .from("document")
        .select()
        .eq("id", id);

      data.map(async (item) => {
        // console.log(item.file_size.split(" ")[0])
        // dispatch(
        //   removeSpace({ size: parseFloat(item.file_size.split(" ")[0]) })
        // );
        const { data, error } = await supabase.storage
          .from("files")
          .remove([item.file_path]);

        if (data) console.log("done");
        if (error) console.log(error);
      });

      const { data: data1, error: error1 } = await supabase
        .from("document")
        .delete()
        .eq("id", id);

      if (data1) {
        console.log(data);
      }
      if (error1) throw error1;
    } catch (error) {
      console.log(error);
    } finally {
      toast.success("File deleted successfully!");
      fetchFileData();
    }
  };
  useEffect(() => {
    dispatch(setFileData({ fileData: fileInfo }));
  }, [dispatch, fileInfo]);
  return (
    <div>
      <table className="table-auto w-full border-collapse min-w-[800px]">
        {/* Table Header */}
        <thead className="bg-gray-100 border-b border-gray-300">
          <tr>
            <th className="p-3 text-center text-gray-700 font-medium">
              <input
                type="checkbox"
                checked={selectedAll}
                onChange={handleSelectAll}
              />
            </th>
            <th className="p-3 text-left text-gray-700 font-medium">
              File Name
            </th>
            <th className="p-3 text-left text-gray-700 font-medium">
              File Size
            </th>
            <th className="p-3 text-left text-gray-700 font-medium">Type</th>
            <th className="p-3 text-left text-gray-700 font-medium">
              Date of Creation
            </th>
            <th className="p-3 text-left text-gray-700 font-medium">Action</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="z-30">
          {fileData &&
            fileData.map((item, index) => (
              <tr
                key={index}
                className={`${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-gray-200`}
              >
                <td className="p-3 text-center">
                  <input
                    type="checkbox"
                    checked={selectedRows[index]}
                    onChange={() => handleRowSelect(index)}
                  />
                </td>
                <td
                  className="p-3 cursor-pointer"
                  onClick={(e) => {
                    const temp = item.file_url.split(".");
                    setFile(item);
                    setFileUrl(item.file_url);

                    setType(temp[temp.length - 1]);
                    setFilePath(item.file_path);
                    showModal();
                  }}
                >
                  {item.file_name}
                </td>
                <td className="p-3">{item.file_size}</td>
                <td className="p-3">{item.type.split("/")[0]}</td>
                <td className="p-3">{item.created_at.split("T")[0]}</td>
                <td className="p-3 flex gap-2 ">
                  {/* <button className="text-white bg-indigo-500 flex gap-2 px-3 py-1 items-center rounded-full cursor-pointer">
                    Edit
                    <EditFilled />
                  </button> */}
                  <Button
                    loading={false}
                    onClick={(e) => {
                      e.target.loading = true;
                      handleOk(item.id);
                      e.target.loading = false;
                    }}
                    className="text-white bg-red-500 flex gap-2 px-3 py-1 items-center rounded-full cursor-pointer z-10"
                  >
                    Delete
                    <DeleteFilled />
                  </Button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      <ModalComponent
        loading={loading}
        handleCancel={handleCancel}
        handleDownload={handleDownload}
        docs={docs}
        file={file}
        fileUrl={fileUrl}
        isModalOpen={isModalOpen}
        type={type}
      />
    </div>
  );
};

export default ListView;
