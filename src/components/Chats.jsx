import React, { useState, useEffect, useCallback } from "react";
import ChatRoom from "./ChatRoom";
import { supabase } from "../../../docs/src/config";
import { useSelector } from "react-redux";
import { toast } from "react-toastify"; // npm install react-toastify
import "react-toastify/dist/ReactToastify.css";

const Chats = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const { userData } = useSelector((state) => state.auth);

  const fetchUsersWithUnreadCounts = useCallback(async () => {
    const { data: usersData, error: userError } = await supabase
      .from("user")
      .select("*");

    if (userError) return;

    const filteredUsers = usersData.filter((u) => u.user_id !== userData?.id);

    const usersWithCounts = await Promise.all(
      filteredUsers.map(async (u) => {
        const { count } = await supabase
          .from("messages")
          .select("*", { count: "exact", head: true })
          .eq("sender_id", u.user_id)
          .eq("receiver_id", userData?.id)
          .eq("is_read", false);

        return { ...u, unreadCount: count || 0 };
      })
    );

    setUsers(usersWithCounts);
  }, [userData?.id]);

  // Real-time listener for new messages
  useEffect(() => {
    const subscription = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload) => {
          if (payload.new.receiver_id === userData?.id) {
            toast.info(`New message from ${payload.new.sender_name || "User"}`);

            // Optional: play sound
            const audio = new Audio("/notification.mp3"); // place file in /public
            audio.play().catch(() => {});

            // Optional: Browser Push Notification
            if (Notification.permission === "granted") {
              new Notification("New Message", {
                body: payload.new.content || "You have a new message!",
                icon: "/chat-icon.png",
              });
            }

            // Refresh unread counts
            fetchUsersWithUnreadCounts();
          }
        }
      )
      .subscribe();

    // Request browser notification permission
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [fetchUsersWithUnreadCounts, userData?.id]);

  useEffect(() => {
    fetchUsersWithUnreadCounts();
  }, [fetchUsersWithUnreadCounts]);

  const handleSelectUser = async (user) => {
    setSelectedUser(user);

    await supabase
      .from("messages")
      .update({ is_read: true })
      .eq("sender_id", user.user_id)
      .eq("receiver_id", userData?.id)
      .eq("is_read", false);

    setUsers((prev) =>
      prev.map((u) =>
        u.user_id === user.user_id ? { ...u, unreadCount: 0 } : u
      )
    );
  };

  return (
    <div className="w-[95%] mx-auto h-[600px] flex gap-2 flex-col md:flex-row">
      {/* User list */}
      <div className="w-full md:w-1/4 h-[200px] md:h-full flex flex-col shadow-xl">
        <h1 className="drop-shadow-md md:text-xl px-2 py-4 text-center bg-indigo-400">
          All Chats
        </h1>
        <div className="overflow-auto scrollbar-hidden text-center md:h-full">
          {users.map((user) => (
            <div
              key={user.id}
              onClick={() => handleSelectUser(user)}
              className={`flex justify-between items-center px-2 py-3 cursor-pointer hover:bg-indigo-100 ${
                selectedUser?.user_id === user.user_id ? "bg-indigo-200" : ""
              }`}
            >
              <span>{user.fname}</span>
              {user.unreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {user.unreadCount}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Room */}
      <div className="w-full md:w-3/4 h-full">
        {selectedUser ? (
          <ChatRoom selectedUser={selectedUser} currentUserId={userData?.id} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select a user to start chat
          </div>
        )}
      </div>
    </div>
  );
};

export default Chats;
