import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";
import { Navigate } from "react-router-dom";
import Loading from "../../../../Loading";
import HomePage from "../../../HomePage";

const Login = () => {
  const [show, setShow] = useState(false);
  const {loading, handleUserLogin} = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
     try {
      await handleUserLogin({email, password}); 

      navigate('/')
     } catch (error) {
       console.log("error",error);
     }
  }

  if(loading){
    return <Loading/>
  }
  
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4">
      <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-500 flex items-center justify-center text-2xl">
            💬
          </div>
      
          <h1 className="text-3xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="text-slate-300 mt-2">
            Connect with friends instantly
          </p>
        </div>

        <form className="space-y-5">
          <input
            onChange={(e)=>{
              setEmail(e.target.value);
            }}
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 outline-none focus:border-indigo-400"
          />

        <div className="relative">
          <input
            onChange={(e)=>{
              setPassword(e.target.value);
            }}
            type={`${show?"text":"password"}`}
            placeholder="Password"
            className="w-full px-4 py-3 pr-16 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 outline-none focus:border-indigo-400"
          />

          <button
            onClick={()=>setShow(prev=>!prev)}
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-indigo-400"
          >
            {`${show?"hidden":"show"}`}
          </button>
        </div>

          <button
            onClick={(e)=>{
              handleSubmit(e);
            }}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:scale-[1.02] transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-slate-300 mt-6">
          New here?{" "}
          <Link
            to="/signup"
            className="text-indigo-400 font-semibold hover:text-indigo-300"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;