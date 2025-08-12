import React from "react";
import ListView from "./ListView";
import GridView from "./GridView";

const FileDashboard = ({ view }) => {
  return (
    <div className="w-full border-2 border-gray-200 rounded-t-xl shadow-lg p-2 mt-5">
      {/* Scrollable Table */}
      <div className="scrollbar-hidden overflow-auto h-[600px] md:h-[700px] w-full">
        {view ? <ListView /> : <GridView />}
      </div>
    </div>
  );
};

export default FileDashboard;
