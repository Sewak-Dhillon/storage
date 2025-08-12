import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    status: false,
    spaceConsumed: null,
    token: "",
    userData: null,
    profileImg: null,
  },

  reducers: {
    login: (state, action) => {
      state.status = true;
      state.token = action.payload.token;
      state.userData = action.payload.userData;
    },

    setData: (state, action) => {
      state.userData = action.payload.userData;
    },

    logout: (state) => {
      state.status = false;
      state.token = "";
      state.userData = null;
    },

    profileUpdate: (state, action) => {
      console.log(action.payload.profileImg);
      state.profileImg = action.payload.profileImg;
      console.log(state.profileImg);
    },

    setSpace: (state, action) => {
      console.log("set", action.payload.size);
      state.spaceConsumed = parseFloat(action.payload.size).toFixed(2);
    },

    removeSpace: (state, action) => {
      console.log("remove", action.payload.size);
      // state.spaceConsumed = 0
      state.spaceConsumed = (
        parseFloat(state.spaceConsumed ?? 0) - parseFloat(action.payload.size)
      ).toFixed(2);
    },
  },
});

export const { login,setData, logout, profileUpdate, setSpace, removeSpace } =
  authSlice.actions;

export default authSlice.reducer;
