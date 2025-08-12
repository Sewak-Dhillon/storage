import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { supabase } from "../../../docs/src/config";
import { setSpace } from "../redux/authSlice"; // You'll need to add this action

const useFetchFIleData = (id) => {
  const [fileInfo, setFileInfo] = useState([]);
  const dispatch = useDispatch();

  const fetchFileData = async () => {
    try {
      const { data, error } = await supabase
        .from("document")
        .select()
        .eq("user_id", id);

      if (error) throw error;

      if (data) {
        setFileInfo(data);

        const totalSize = data
          .reduce((sum, file) => {
            return sum + parseFloat(file.file_size);
          }, 0)
          .toFixed(2);

        dispatch(setSpace({ size: totalSize }));
      }
    } catch (error) {
      console.log("Home fetch data error ", error);
    }
  };

  return [fileInfo, fetchFileData];
};

export default useFetchFIleData;
