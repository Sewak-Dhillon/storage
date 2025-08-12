import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../../docs/src/redux/authSlice";
import { supabase } from "../../../docs/src/config";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { setData } from "../redux/authSlice";

const Setting = () => {
  const [active, setActive] = useState("profile");
  const { userData } = useSelector((state) => state.auth);
  const [isDisabled, setIsDisabled] = useState(true);
  const navigate = useNavigate();
  const [preview, setPreview] = useState(userData.user_metadata.profile_url);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const handleDelete = () => {
    setPreview(userData.user_metadata.profile_url); // Clear preview
    // Later also delete from Supabase storage & update user metadata
  };

  const handleProfileImageChange = async (file) => {
    const files = file.target.files[0];
    if (!files) return;
    try {
      const bucketName = "profile";
      const userFolder = userData.id;
      const ext = files.name.split(".").pop();
      const fileName = `profile.${ext}`;
      const filePath = `${userFolder}/${fileName}`;

      // 1️⃣ Delete old file (if exists)
      const { data: existingFiles, error: listError } = await supabase.storage
        .from(bucketName)
        .list("", { limit: 100 });

      if (listError) throw listError;

      const oldFile = existingFiles.find((f) => f.name.startsWith(userData.id));

      if (oldFile) {
        const { error: deleteError } = await supabase.storage
          .from(bucketName)
          .remove([oldFile.name]);
        if (deleteError) throw deleteError;
      }

      // 2️⃣ Upload new file (allow overwrite with upsert: true)
      const { error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(filePath, files, { upsert: true });
      if (uploadError) throw uploadError;

      // 3️⃣ Get public URL
      const { data: publicUrlData } = supabase.storage
        .from(bucketName)
        .getPublicUrl(filePath);
      const publicUrl = publicUrlData.publicUrl;

      // 4️⃣ Update user table
      const { error: tableError } = await supabase
        .from("user")
        .update({ profile_url: publicUrl })
        .eq("user_id", userData.id);
      if (tableError) throw tableError;

      setPreview(publicUrl);

      // 5️⃣ Update Redux state
      dispatch(
        setData({
          userData: {
            ...userData,
            user_metadata: {
              ...userData.user_metadata,
              profile_url: publicUrl,
            },
          },
        })
      );

      toast.success("Profile picture updated!");
    } catch (err) {
      console.error("Error updating profile picture:", err);
      toast.error("Failed to update profile picture.");
    }
  };

  const handleProfileUpdate = async (formData) => {
    try {
      const { error: authError } = await supabase.auth.updateUser({
        email: formData.email,
        data: {
          fname: formData.fname,
          lname: formData.lname,
        },
      });

      if (authError) {
        toast.error(`Auth update failed: ${authError.message}`);
        return;
      }

      const { error: tableError } = await supabase
        .from("user")
        .update({
          fname: formData.fname,
          lname: formData.lname,
          email: formData.email,
        })
        .eq("user_id", userData.id);

      if (tableError) {
        toast.error(`Profile table update failed: ${tableError.message}`);
        return;
      }

      dispatch(
        setData({
          userData: {
            ...userData,
            email: formData.email,
            user_metadata: {
              ...userData.user_metadata,
              fname: formData.fname,
              lname: formData.lname,
            },
          },
        })
      );

      toast.success("Profile updated successfully!");
      toast.info(
        "A confirmation email has been sent. Email change will apply after confirmation."
      );
      setIsDisabled(true);
    } catch (err) {
      console.error("Unexpected error:", err);
      toast.error("An unexpected error occurred.");
    }
  };

  const handlePasswordChange = async (data) => {
    const { newPassword } = data;
    const { error } = await supabase.auth.updateUser({ password: newPassword });

    if (error) {
      alert(error.message);
    } else {
      alert("Password updated successfully!");
      handleLogout();
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="min-h-[500px] flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-1/4 bg-white p-6">
        <ul className="space-y-4">
          <li>
            <p
              onClick={() => setActive("profile")}
              className={` ${
                active === "profile"
                  ? " text-indigo-800 font-semibold "
                  : " text-indigo-400 font-semibold"
              } cursor-pointer`}
            >
              Profile Setting
            </p>
          </li>
          <li>
            <p
              onClick={() => setActive("account")}
              className={` ${
                active === "account"
                  ? " text-indigo-800 font-semibold "
                  : " text-indigo-400 font-semibold"
              } cursor-pointer`}
            >
              Account Setting
            </p>
          </li>
        </ul>
      </div>

      <div className="flex-1">
        {active === "profile" && (
          <div className={`p-8 bg-indigo-50 h-full`}>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Profile Setting
            </h2>

            <div className="bg-white rounded-lg p-6">
              {/* Profile Picture Section */}
              <div className="flex items-center mb-6">
                <img
                  src={preview}
                  alt="Profile"
                  className="w-20 h-20 rounded-full mr-4 border-2 border-indigo-500 object-cover"
                />
                <div className="flex flex-col md:flex-row gap-3 items-center justify-center text-xs md:text-sm">
                  <label className="bg-indigo-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-indigo-600 cursor-pointer">
                    Change picture
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleProfileImageChange}
                    />
                  </label>
                  <button
                    onClick={handleDelete}
                    className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg shadow-md hover:bg-gray-100"
                  >
                    Delete picture
                  </button>
                </div>
              </div>

              {/* Form Section */}
              <form
                className="space-y-6"
                onSubmit={handleSubmit(handleProfileUpdate)}
              >
                {/* First Name */}
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    First name
                  </label>
                  <input
                    type="text"
                    defaultValue={userData.user_metadata.fname}
                    disabled={isDisabled}
                    {...register("fname", {
                      required: "First name is required",
                    })}
                    className={`${
                      isDisabled ? "bg-gray-200" : "bg-white"
                    } w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                  />
                  {errors.fname && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.fname.message}
                    </p>
                  )}
                </div>

                {/* Last Name */}
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Last name
                  </label>
                  <input
                    type="text"
                    defaultValue={userData.user_metadata.lname}
                    disabled={isDisabled}
                    {...register("lname", {
                      required: "Last name is required",
                    })}
                    className={`${
                      isDisabled ? "bg-gray-200" : "bg-white"
                    } w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                  />
                  {errors.lname && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.lname.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue={userData.email}
                    disabled={isDisabled}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Invalid email address",
                      },
                    })}
                    className={`${
                      isDisabled ? "bg-gray-200" : "bg-white"
                    } w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="flex mt-6 flex-col md:flex-row text-xs gap-3 md:text-sm items-center justify-center text-center">
                  <button
                    type="button"
                    onClick={() => setIsDisabled(false)} // Enable inputs
                    className="bg-indigo-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-indigo-600"
                  >
                    Edit Profile
                  </button>
                  <button
                    type="submit"
                    onClick={() => setIsDisabled(true)} // Save and disable inputs
                    className="bg-indigo-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-indigo-600"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDisabled(true)} // Cancel and disable inputs
                    className="bg-indigo-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-indigo-600"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {active === "account" && (
          <div className={`p-8 bg-indigo-50 h-full`}>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Account Setting
            </h2>

            <div className="bg-white rounded-lg p-6">
              <form
                className="space-y-6"
                onSubmit={handleSubmit(handlePasswordChange)}
              >
                <h2 className="text-xl text-gray-800 mb-6">
                  Change Your Password
                </h2>

                {/* New Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    {...register("newPassword", {
                      required: "New password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                    className={`bg-white w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                  />
                  {errors.newPassword && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.newPassword.message}
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                      validate: (value) =>
                        value === watch("newPassword") ||
                        "Passwords do not match",
                    })}
                    className="bg-white w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>
                <div className="flex flex-col md:flex-row mt-6 gap-3">
                  <button
                    type="submit"
                    className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600"
                  >
                    Change Password
                  </button>
                  <Link
                    to={"/dashboard/subscription"}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg text-center shadow-md hover:bg-green-600"
                  >
                    Add Subscription
                  </Link>
                  <button
                    onClick={() => alert("Subscription Removed!")} // Remove subscription
                    className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600"
                  >
                    Remove Subscription
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Setting;
