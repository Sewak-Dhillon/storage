import React from "react";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import "@cyntler/react-doc-viewer/dist/index.css";
import { Button, Modal, Typography, Divider, Spin } from "antd";
import {
  DownloadOutlined,
  FileOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import styled from "@emotion/styled";
import moment from "moment";

const { Text, Title } = Typography;

const ModalComponent = ({
  isModalOpen,
  handleCancel,
  handleDownload,
  file,
  loading,
  fileUrl,
  docs,
  type,
}) => {
  return (
    <StyledModal
      width="80vw"
      centered
      open={isModalOpen}
      onCancel={handleCancel}
      footer={null}
      closable={false}
      maskStyle={{ backdropFilter: "blur(5px)" }}
    >
      <ModalGlass>
        <MainContent>
          {/* Preview Area */}
          <PreviewArea>
            <PreviewCard>
              {type === "pdf" ? (
                <iframe
                  src={fileUrl}
                  title="PDF Preview"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "none",
                    borderRadius: "14px",
                  }}
                />
              ) : ["jpeg", "jpg", "png", "gif", "webp"].includes(type) ? (
                <img
                  src={fileUrl}
                  alt="Preview"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    borderRadius: "14px",
                    background: "#fff",
                  }}
                />
              ) : ["mp4", "webm", "ogg"].includes(type) ? (
                <video
                  src={fileUrl}
                  controls
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    borderRadius: "14px",
                  }}
                />
              ) : ["mp3", "wav", "ogg"].includes(type) ? (
                <AudioContainer>
                  <FileOutlined
                    style={{
                      fontSize: "56px",
                      color: "#1677ff",
                      marginBottom: "12px",
                    }}
                  />
                  <Text
                    strong
                    style={{ marginBottom: "16px", fontSize: "18px" }}
                  >
                    {file?.file_name}
                  </Text>
                  <audio
                    src={fileUrl}
                    controls
                    style={{ width: "100%", maxWidth: "320px" }}
                  />
                </AudioContainer>
              ) : (
                <DocViewer
                  documents={docs}
                  pluginRenderers={DocViewerRenderers}
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "14px",
                    overflow: "hidden",
                  }}
                />
              )}
            </PreviewCard>
          </PreviewArea>

          {/* Details Sidebar */}
          <DetailsSidebar>
            <DetailSection>
              <SidebarHeader>
                <FileOutlined
                  style={{ fontSize: 24, color: "#1677ff", marginRight: 6 }}
                />
                <Title level={4} style={{ margin: 0, wordBreak: "break-word" }}>
                  {file?.file_name}
                </Title>
              </SidebarHeader>
              <Divider style={{ margin: "12px 0" }} />
              <InfoGroup>
                <InfoLabel>
                  <CalendarOutlined style={{ marginRight: "4px" }} />
                  Uploaded
                </InfoLabel>
                <InfoValue>
                  {moment(file?.created_at?.split("T")?.[0]).format(
                    "DD MMM, YYYY"
                  )}
                </InfoValue>
              </InfoGroup>
              <Divider />
              <Title level={5}>Details</Title>
              <InfoRow>
                <InfoGroup>
                  <InfoLabel>Size</InfoLabel>
                  <InfoValue>{file?.file_size}</InfoValue>
                </InfoGroup>
                <InfoGroup>
                  <InfoLabel>Format</InfoLabel>
                  <InfoValue>
                    {
                      file?.file_url.split(".")?.[
                        file?.file_url.split(".").length - 1
                      ]
                    }
                  </InfoValue>
                </InfoGroup>
              </InfoRow>
              <ButtonGroup>
                <Button
                  onClick={handleCancel}
                  size="large"
                  style={{ borderRadius: "8px" }}
                >
                  Close
                </Button>
                <Button
                  type="primary"
                  loading={loading}
                  onClick={handleDownload}
                  size="large"
                  icon={<DownloadOutlined />}
                  className="bg-gradient-to-br from-indigo-300 to-indigo-600"
                  style={{
                    borderRadius: "8px",
                    boxShadow: "0 2px 6px rgba(22,119,255,0.2)",
                    fontWeight: "bold",
                  }}
                >
                  Download
                </Button>
              </ButtonGroup>
            </DetailSection>
          </DetailsSidebar>
        </MainContent>
      </ModalGlass>
    </StyledModal>
  );
};

export default ModalComponent;

// --- Styled Components ---
const StyledModal = styled(Modal)`
  .ant-modal-content {
    background: none;
    box-shadow: none;
    padding: 0;
  }
  .ant-modal-body {
    height: 100%;
    padding: 0;
  }
`;

const ModalGlass = styled.div`
  background: linear-gradient(
    120deg,
    rgba(225, 238, 255, 0.95) 0%,
    rgba(255, 255, 255, 0.98) 100%
  );
  backdrop-filter: blur(8px);
  border-radius: 16px;
  box-shadow: 0 24px 48px rgba(60, 80, 110, 0.08);
  height: 80vh;
  overflow: hidden;
  display: flex;
`;

const MainContent = styled.div`
  display: flex;
  flex: 1;
  height: 100%;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const PreviewArea = styled.div`
  flex: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: linear-gradient(120deg, #f8fbff 0%, #f6faff 100%);
  @media (max-width: 768px) {
    padding: 12px;
    min-height: 200px;
  }
`;

const PreviewCard = styled.div`
  width: 100%;
  height: 100%;
  max-width: 800px;
  min-height: 300px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(50, 60, 80, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const LoadingWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AudioContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 12px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(38, 119, 255, 0.1);
`;

const DetailsSidebar = styled.div`
  flex: 1;
  height: 100%;
  background: rgba(255, 255, 255, 0.98);
  box-shadow: -4px 0 14px rgba(90, 130, 200, 0.05);
  display: flex;
  flex-direction: column;
  min-width: 300px;
  @media (max-width: 768px) {
    width: 100%;
    box-shadow: none;
  }
`;

const DetailSection = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: 100%;
`;

const SidebarHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const InfoGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const InfoRow = styled.div`
  display: flex;
  gap: 22px;
  margin-bottom: 10px;
`;

const InfoLabel = styled(Text)`
  color: #8a94ad;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
`;

const InfoValue = styled(Text)`
  font-size: 14px;
  font-weight: 600;
  color: #2d3559;
`;

const ButtonGroup = styled.div`
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 16px;
  border-top: 1px solid #e8eaed;
`;
