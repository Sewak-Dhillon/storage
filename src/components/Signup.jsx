import React from "react";
import Input from "./Input";
import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faGithub,
  faGoogle,
} from "@fortawesome/free-brands-svg-icons";
import { supabase } from "../../../docs/src/config";
import { toast } from "react-toastify";

const Signup = ({ setShow }) => {
  const handleSignup = async (formData) => {
    try {
      // Sign up with Supabase Auth
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            fname: formData.fname,
            lname: formData.lname,
            member_type: "Basic Member",
            storage: 500,
            profile_url:
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6bwmHYRqZxzp7pYOQ-jsVIeKOwR8GkOTPgaFTdusfP-c11TVyTpeKo3NFc5xnz7R4JU8&usqp=CAU",
          },
        },
      });

      if (signUpError) {
        console.error("Auth signup error:", signUpError);
        toast.error("Signup failed. Please try again.");
        return;
      }

      const user = data.user;
      if (!user) {
        console.error(
          "User object is null. Email verification may be required."
        );
        toast.info("Please verify your email to complete registration.");
        return;
      }

      // Insert into custom `user` table
      const { error: insertError } = await supabase.from("user").insert({
        fname: formData.fname,
        lname: formData.lname,
        member_type: "Basic Member",
        email: formData.email,
        user_id: user.id,
        storage: 500,
        profile_url:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6bwmHYRqZxzp7pYOQ-jsVIeKOwR8GkOTPgaFTdusfP-c11TVyTpeKo3NFc5xnz7R4JU8&usqp=CAU",
      });

      if (insertError) {
        console.error("Insert error:", insertError);
        toast.error("Signup succeeded but saving profile failed.");
        return;
      }

      toast.success("Signup successful!");
      setShow((prev) => !prev);
    } catch (err) {
      console.error("Unexpected error:", err);
      toast.error("An unexpected error occurred. Please try again.");
    }
  };

  const { register, handleSubmit } = useForm();

  return (
    <div className="min-w-[400px] bg-gray-50 shadow-lg px-5 py-10 rounded-lg">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-3xl font-semibold">Create an account</h1>
        <p>
          Already have an account?{" "}
          <span
            onClick={() => setShow((prev) => !prev)}
            className="text-indigo-500 cursor-pointer hover:underline font-bold"
          >
            Login
          </span>
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(handleSignup)} className="space-y-5 mt-5">
        <div className="flex gap-2">
          <Input
            label="First name : "
            placeholder="Enter your first name"
            {...register("fname", { required: true })}
          />
          <Input
            label="Last name : "
            placeholder="Enter your last name"
            {...register("lname", {
              required: true,
            })}
          />
        </div>

        <Input
          label="Email : "
          placeholder="Enter your email"
          type="email"
          {...register("email", {
            required: true,
            validate: {
              matchPattern: (value) =>
                /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
                  value
                ) || "Email must be a valid Address",
            },
          })}
        />

        <Input
          label="Password : "
          placeholder="Enter your password"
          type="password"
          {...register("password", {
            required: true,
          })}
        />

        <button
          type="submit"
          className="hover:bg-indigo-600 w-full bg-indigo-500 py-3 rounded-lg text-md font-semibold text-white cursor-pointer"
        >
          Sign up
        </button>
      </form>

      {/* Social Login Section */}
      <div className="flex justify-between items-center mt-5">
        <hr className="h-0.5 w-[30%] bg-gray-400" />
        <p className="px-2 py-3">Or continue with</p>
        <hr className="h-0.5 w-[30%] bg-gray-400" />
      </div>

      <div className="flex justify-between gap-2 mt-5">
        <button className="border-2 border-gray-400 px-14 rounded-lg py-2 hover:bg-gray-300">
          <FontAwesomeIcon icon={faFacebook} />
        </button>
        <button className="border-2 border-gray-400 px-14 rounded-lg py-2 hover:bg-gray-300">
          <FontAwesomeIcon icon={faGoogle} />
        </button>
        <button className="border-2 border-gray-400 px-14 rounded-lg py-2 hover:bg-gray-300">
          <FontAwesomeIcon icon={faGithub} />
        </button>
      </div>
    </div>
  );
};

export default Signup;
