import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  Modal,
  Space,
  Upload,
  Typography,
  message,
  Progress,
  Card,
} from "antd";
import {
  UploadOutlined,
  InboxOutlined,
  FileOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { supabase } from "../../../docs/src/config";
import useFetchFIleData from "../utils/useFetchFIleData";
import { setFileData } from "../redux/fileSlice";
import { setSpace } from "../redux/authSlice";

const { Dragger } = Upload;
const { Text, Title } = Typography;

const MainSecondComponent = () => {
  const inputRef = useRef(null);
  const { userData } = useSelector((state) => state.auth);
  const [fileInfo, fetchFileData] = useFetchFIleData(userData.id);
  const [visible, setVisible] = useState(false);
  const dispatch = useDispatch();
  const [fileList, setFileList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Handle modal visibility
  const showModal = () => setVisible(true);
  const hideModal = () => {
    setVisible(false);
    setFileList(null);
    setUploadProgress(0);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const uploadProps = {
    name: "file",
    multiple: false,
    fileList: fileList ? [fileList] : [],
    beforeUpload: (file) => {
      // Prevent auto upload, just add to list
      setFileList(file);
      return false;
    },
    onRemove: () => {
      setFileList(null);
    },
    onChange: (info) => {
      const { status } = info.file;
      if (status === "done") {
        message.success(`${info.file.name} file uploaded successfully.`);
      } else if (status === "error") {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
    onDrop(e) {
      console.log("Dropped files", e.dataTransfer.files);
    },
  };

  const handleSubmit = async () => {
    if (!fileList) {
      message.warning("Please select a file first");
      return;
    }

    try {
      setLoading(true);
      setUploadProgress(10);

      const timeStamp = Date.now();
      console.log(fileList);

      setUploadProgress(30);
      const { data, error } = await supabase.storage
        .from("files")
        .upload(`${fileList.name}`, fileList);

      setUploadProgress(60);
      const { data: publicData, error: urlError } = supabase.storage
        .from("files")
        .getPublicUrl(`${fileList.name}`);

      if (error) throw error;
      if (urlError) throw urlError;

      setUploadProgress(80);
      if (data && publicData) {
        try {
          // dispatch(
          //   setSpace({ size: (fileList.size / (1024 * 1024)).toFixed(2) })
          // );
          const url = publicData.publicUrl;
          const { error } = await supabase.from("document").insert({
            user_id: userData.id,
            type: fileList.type,
            file_name: fileList.name,
            file_url: url,
            file_size: (fileList.size / (1024 * 1024)).toFixed(2) + " MB",
            file_path: `${fileList.name}`,
          });
          console.log(publicData.publicUrl);
          if (error) throw error;
        } catch (error) {
          console.log("insert doc", error);
          throw error;
        }

        setUploadProgress(100);
        toast.success("File Uploaded successfully!");

        // Small delay to show 100% progress
        setTimeout(() => {
          hideModal();
          fetchFileData();
        }, 500);
      }
    } catch (error) {
      console.log(error);
      message.error("Upload failed. Please try again.");
      setUploadProgress(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    dispatch(setFileData({ fileData: fileInfo }));
  }, [fileInfo, dispatch]);

  return (
    <div className="flex justify-between py-3">
      <p className="text-2xl font-bold">My Files</p>
      <button
        onClick={showModal}
        className="text-white bg-indigo-500 flex gap-2 px-4 py-2 items-center rounded-full cursor-pointer font-bold hover:bg-indigo-600 transition-colors duration-200"
      >
        Upload
        <UploadOutlined />
      </button>

      <Modal
        title={
          <div className="flex items-center gap-2">
            <UploadOutlined className="text-blue-500" />
            <Title level={4} style={{ margin: 0 }}>
              Upload File
            </Title>
          </div>
        }
        open={visible}
        onCancel={hideModal}
        footer={null}
        width={520}
        centered
        destroyOnClose
      >
        <Space direction="vertical" style={{ width: "100%" }} size="large">
          {/* Drag and Drop Upload Area */}
          <Dragger
            {...uploadProps}
            style={{
              background: "#fafafa",
              border: "2px dashed #d9d9d9",
              borderRadius: "8px",
              padding: "20px",
            }}
            className="hover:border-blue-400 hover:bg-blue-50 transition-all duration-200"
          >
            <div className="text-center">
              <InboxOutlined
                style={{
                  fontSize: "48px",
                  color: "#1890ff",
                  marginBottom: "16px",
                }}
              />
              <Title
                level={4}
                style={{ color: "#1890ff", marginBottom: "8px" }}
              >
                Drag & Drop your file here
              </Title>
              <Text type="secondary" style={{ fontSize: "14px" }}>
                or click to browse and select a file
              </Text>
              <div style={{ marginTop: "8px" }}>
                <Text type="secondary" style={{ fontSize: "12px" }}>
                  Supports all file formats
                </Text>
              </div>
            </div>
          </Dragger>

          {/* File Preview */}
          {fileList && (
            <Card
              size="small"
              style={{
                background: "#f6f8ff",
                border: "1px solid #e6f4ff",
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileOutlined
                    style={{ color: "#1890ff", fontSize: "16px" }}
                  />
                  <div>
                    <Text strong style={{ fontSize: "14px" }}>
                      {fileList.name}
                    </Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: "12px" }}>
                      {formatFileSize(fileList.size)}
                    </Text>
                  </div>
                </div>
                <Button
                  type="text"
                  size="small"
                  icon={<DeleteOutlined />}
                  onClick={() => setFileList(null)}
                  style={{ color: "#ff4d4f" }}
                />
              </div>
            </Card>
          )}

          {/* Upload Progress */}
          {uploadProgress > 0 && uploadProgress < 100 && (
            <Progress
              percent={uploadProgress}
              status="active"
              strokeColor="#1890ff"
              size="small"
            />
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-2">
            <Button onClick={hideModal} disabled={loading}>
              Cancel
            </Button>
            <Button
              type="primary"
              onClick={handleSubmit}
              loading={loading}
              disabled={!fileList}
              icon={<UploadOutlined />}
              style={{
                background: fileList ? "#1890ff" : undefined,
                borderColor: fileList ? "#1890ff" : undefined,
              }}
            >
              {loading ? "Uploading..." : "Upload File"}
            </Button>
          </div>
        </Space>
      </Modal>
    </div>
  );
};

export default MainSecondComponent;
