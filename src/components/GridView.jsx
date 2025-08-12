import { Button, Card, List, Modal } from "antd";
import React, { useEffect, useState } from "react";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Avatar } from "antd";
const { Meta } = Card;
import { useDispatch, useSelector } from "react-redux";
import useFetchFIleData from "../utils/useFetchFIleData";
import { toast } from "react-toastify";
import { supabase } from "../../../docs/src/config";
import { setFileData } from "../redux/fileSlice";
import ModalComponent from "./ModalComponent";

const GridView = () => {
  const { userData } = useSelector((state) => state.auth);
  const { fileData } = useSelector((state) => state.file);
  const dispatch = useDispatch();
  const [filePath, setFilePath] = useState("");
  const [fileInfo, fetchFileData] = useFetchFIleData(userData.id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fileUrl, setFileUrl] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);

  const image =
    "https://cdn0.iconfinder.com/data/icons/apple-apps/100/Apple_Photos-512.png";
  const application =
    "https://e7.pngegg.com/pngimages/193/938/png-clipart-pdf-computer-icons-theme-cool-business-card-background-pdf-icon-miscellaneous-text.png";
  const audio =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNSBg7DmK73wsAKOyefxBMXxymE5xHYkY6w1LWZHfz8vm_EuMtu62Io0dICQe6Vw29ye4&usqp=CAU";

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

  const handleOk = async (id) => {
    try {
      const { data, error } = await supabase
        .from("document")
        .select()
        .eq("id", id);

      data.map(async (item) => {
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
  }, [fileInfo, dispatch]);

  return (
    <div className="">
      <div className="flex flex-wrap gap-3 ">
        {fileData?.map((item) => (
          <Card
            className="max-w-[200px]"
            actions={[
              // <EditOutlined key="edit" />,
              <DeleteOutlined key="delete" onClick={() => handleOk(item.id)} />,
            ]}
          >
            <Meta
              className="cursor-pointer"
              onClick={() => {
                const temp = item.file_url.split(".");
                setFileUrl(item.file_url);
                setType(temp[temp.length - 1]);
                setFilePath(item.file_path);
                showModal();
              }}
              avatar={
                <Avatar
                  src={
                    (item.type.split("/")[0] === "audio" && audio) ||
                    (item.type.split("/")[0] === "image" && image) ||
                    (item.type.split("/")[0] === "application" && application)
                  }
                />
              }
              title={item.file_name}
              description={`${item.file_size}`}
            />
          </Card>
        ))}
      </div>
      <ModalComponent
        loading={loading}
        handleCancel={handleCancel}
        handleDownload={handleDownload}
        docs={docs}
        fileUrl={fileUrl}
        isModalOpen={isModalOpen}
        type={type}
      />
    </div>
  );
};

export default GridView;
