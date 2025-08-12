import { MoreOutlined } from "@ant-design/icons";
import React, { useState } from "react";

const Messages = () => {
  const messages = [
    {
      sender: "Alice",
      receiver: "Bob",
      message: "first one",
    },
    {
      sender: "Bob",
      receiver: "Alice",
      message: "I'm good, Alice! How about you?",
    },
    {
      sender: "Alice",
      receiver: "Bob",
      message: "I'm doing well, thanks for asking!",
    },
    {
      sender: "Charlie",
      receiver: "Alice",
      message: "Alice, do you have the report?",
    },
    // Add more messages here...
  ];

  const [visibleDeleteIndex, setVisibleDeleteIndex] = useState(null);

  const handleMoreClick = (index) => {
    setVisibleDeleteIndex(visibleDeleteIndex === index ? null : index);
  };

  const handleDelete = (index) => {
    console.log(`Delete message at index ${index}`);
    // Add your delete logic here (e.g., update state or make an API call)
  };

  return (
    <div className="h-[75%] md:h-[80%] border-x-2 bg-white overflow-auto scrollbar-hidden">
      <div className="flex flex-col text-lg">
        {messages.map((item, index) => (
          <div
            key={index}
            className="group flex px-4 py-2 justify-start items-center relative group z-10"
          >
            {item.sender === "Alice" ? (
              <div className="flex justify-end items-center w-full z-10">
                <p className="mx-2 cursor-pointer">{item.message}</p>
                <MoreOutlined
                  className="invisible group-hover:visible cursor-pointer absolute right-2"
                  onClick={() => handleMoreClick(index)}
                />
                {visibleDeleteIndex === index && (
                  <div
                    className="cursor-pointer z-20 absolute top-10 bg-indigo-300 px-5 py-2"
                    onClick={() => handleDelete(index)}
                  >
                    <p>Delete</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex justify-start items-center w-full z-10">
                <MoreOutlined
                  className="invisible group-hover:visible cursor-pointer absolute left-2"
                  onClick={() => handleMoreClick(index)}
                />
                <p className="mx-2 cursor-pointer">{item.message}</p>
                {visibleDeleteIndex === index && (
                  <div
                    className="cursor-pointer z-20 absolute top-10 bg-indigo-300 px-5 py-2"
                    onClick={() => handleDelete(index)}
                  >
                    <p>Delete</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Messages;
