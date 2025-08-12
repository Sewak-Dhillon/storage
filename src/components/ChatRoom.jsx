import React, { useState, useEffect } from "react";
import {
  DeliveredProcedureOutlined,
  LinkOutlined,
  SendOutlined,
  VideoCameraOutlined,
  PhoneOutlined,
  MoreOutlined,
} from "@ant-design/icons";
import { supabase } from "../../../docs/src/config";

const ChatRoom = ({ selectedUser, currentUserId, onUpdateSelectedUser }) => {
  const [show, setShow] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .in("sender_id", [currentUserId, selectedUser.user_id])
      .in("receiver_id", [currentUserId, selectedUser.user_id])
      .order("created_at", { ascending: true });

    if (!error) setMessages(data);
  };

  // Fetch chat history
  useEffect(() => {
    if (!selectedUser) return;
    fetchMessages();
    // markMessagesAsRead();
  }, [selectedUser]);

  // Listen for real-time updates
  useEffect(() => {
    if (!selectedUser) return;
    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload) => {
          const msg = payload.new;
          if (
            (msg.sender_id === currentUserId &&
              msg.receiver_id === selectedUser.user_id) ||
            (msg.sender_id === selectedUser.user_id &&
              msg.receiver_id === currentUserId)
          ) {
            setMessages((prev) => [...prev, msg]);
          }
        }
      )
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, [selectedUser]);

  // Send message
  const sendMessage = async () => {
    if (!text.trim()) return;
    const { error } = await supabase.from("messages").insert([
      {
        sender_id: currentUserId,
        receiver_id: selectedUser.user_id,
        message: text,
      },
    ]);
    if (!error) {
      setText("");
      fetchMessages();
    }
  };

  return (
    <div className="flex flex-col w-full h-full">
      {/* Chat Header */}
      <div className="flex h-[10%] justify-between drop-shadow-md bg-indigo-400 text-white px-1 py-2 z-40">
        <div className="flex gap-3 items-center">
          <img
            src={selectedUser?.profile_url}
            alt=""
            className="w-10 cursor-pointer rounded-full h-10"
          />
          <p className="md:text-xl">{selectedUser.fname}</p>
        </div>
        <div className="flex gap-5 cursor-pointer md:text-xl relative ">
          <VideoCameraOutlined className="hover:text-black" />
          <PhoneOutlined className="hover:text-black" />
          <div className="item-center flex z-50">
            <MoreOutlined
              className="hover:text-black"
              onClick={() => setShow((prev) => !prev)}
            />
            {show && (
              <div className="w-40 cursor-pointer absolute top-[50px] right-[1px] bg-indigo-300">
                <p className="cursor-pointer hover:bg-indigo-400 px-5 py-2">
                  Clear Chat
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 border-x-2 bg-white overflow-auto p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`my-2 ${
              msg.sender_id === currentUserId ? "text-right" : "text-left"
            }`}
          >
            <span
              className={`inline-block px-3 py-2 rounded-lg ${
                msg.sender_id === currentUserId
                  ? "bg-indigo-200"
                  : "bg-gray-200"
              }`}
            >
              {msg.message}
            </span>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex h-[15%] md:h-[10%] text-xl justify-between md:justify-evenly drop-shadow-md bg-indigo-400 text-white p-2">
        <div className="flex gap-5 items-center cursor-pointer md:text-xl">
          <LinkOutlined className="hover:text-black" />
          <DeliveredProcedureOutlined className="hover:text-black" />
        </div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="w-44 md:min-w-[40rem] px-2 py-1 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-indigo-300"
          placeholder="Message..."
        />
        <SendOutlined
          className="hover:text-black cursor-pointer"
          onClick={sendMessage}
        />
      </div>
    </div>
  );
};

export default ChatRoom;
