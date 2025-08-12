import React from "react";
import Input from "./Input";
import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faGithub, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { supabase } from "../../../docs/src/config";
import { login } from "../../../docs/src/redux/authSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
const   Login = ({setShow}) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const handleLogin = async(formData) => {
     try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: formData.email,
            password: formData.password,
          });
          if (data) {
            console.log(data);
            dispatch(
              login({
                token: data.session.access_token,
                userData: data?.user,
              })
            );
            // try {
            //   const { data:img, error } = await supabase
            //     .from("user")
            //     .select("profileImg")
            //     .eq("user_id", data?.user.id);
            //     if(img){
            //       dispatch(
            //         profileUpdate({
            //           profileImg : img[0].profileImg
            //         })
            //       );
            //     }
            //     if(error) throw error
            // } catch (error) {
            //   console.log("img fetch",error)
            // }
            navigate("/dashboard");
          }
          if (error) throw error;
        } catch (error) {
          console.log(error);
        }
  };
  const { register, handleSubmit } = useForm();
  return (
    <div className="min-w-[400px] bg-gray-50 shadow-lg px-5 py-10 rounded-lg">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-3xl font-semibold">Login to your account</h1>
        <p >
            Or <span onClick={()=>setShow((prev) => !prev)} className="text-indigo-500 cursor-pointer hover:underline font-bold">create an account</span>
        </p>
      </div>

      <form onSubmit={handleSubmit(handleLogin)} className="space-y-5 mt-3">
        <Input
          label="Email : "
          placeholder="Enter your email"
          type="email"
          {...register("email", {
            required: true,
          })}
        />
        <Input
          label="Password : "
          placeholder="Enter your password"
          type="password"
          {...register("password", {
            required: true,
            validate: {
              matchPattern: (value) =>
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
                  value
                ) ||
                "Password must be of length greater than 8 and contain alpha numeric values including special charater",
            },
          })}
        />
        <div className="flex justify-between">
            <div className="flex gap-2 ">
                <input type="checkbox" id="remember" className="cursor-pointer"/>
                <label htmlFor="remember" className="cursor-pointer">Remember me</label>
            </div>
            <p className="text-indigo-500 cursor-pointer hover:underline font-bold">Forget your password?</p>
        </div>

        <button type="submit" className="w-full bg-indigo-500 py-3 rounded-lg text-md font-semibold text-white cursor-pointer hover:bg-indigo-600">
            Sign in
        </button>

      </form>
        <div className="flex justify-between items-center">
            <hr className="h-0.5 w-[30%] bg-gray-400"/>
            <p className="px-2 py-3">Or continue with</p>
            <hr className="h-0.5 w-[30%] bg-gray-400"/>
        </div>

        <div className="flex justify-between gap-2">
            <button className="border-2 border-gray-400 px-8 md:px-14 rounded-lg py-2 hover:bg-gray-300">
            <FontAwesomeIcon icon={faFacebook} />
            </button>
            <button className="border-2 border-gray-400 px-8 md:px-14 rounded-lg py-2 hover:bg-gray-300">
            <FontAwesomeIcon icon={faGoogle} />
            </button>
            <button className="border-2 border-gray-400 px-8 md:px-14 rounded-lg py-2 hover:bg-gray-300">
            <FontAwesomeIcon icon={faGithub} />
            </button>
        </div>
    </div>
  );
};

export default Login;
