import { createSlice } from "@reduxjs/toolkit";

const fileSlice = createSlice({
  name: "file",
  initialState: {
    fileData: null,
  },
  reducers: {
    setFileData  : (state,action)=>{
      state.fileData = action.payload.fileData
    },
  },
});

export const { setFileData } = fileSlice.actions;

export default fileSlice.reducer;
