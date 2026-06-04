import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";
import Loading from "../../../../Loading";


const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('');

  // const {loading, handleUserSignup} = useAuth();

  const {loading, handleUserSignup} = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await handleUserSignup({username, email, password});
      navigate("/")
    } catch (error) {
      navigate("/signup")
    }
  }

  if(loading){
     return <Loading/>
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4">
      <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-2xl">
            🚀
          </div>

          <h1 className="text-3xl font-bold text-white">
            Create Account
          </h1>

          <p className="text-slate-300 mt-2">
            Join the conversation today
          </p>
        </div>

        <form className="space-y-5">
          <input
            onChange={(e)=>{
              setUsername(e.target.value)
            }}
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 outline-none focus:border-indigo-400"
          />

          <input
            onChange={(e)=>{
              setEmail(e.target.value);
            }}
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 outline-none focus:border-indigo-400"
          />

          <input
            onChange={(e)=>{
              setPassword(e.target.value);
            }}
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 outline-none focus:border-indigo-400"
          />

          <input
            onChange={(e)=>{
              setConfirmPassword(e.target.value);
            }}
            type="password"
            placeholder="Confirm Password"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 outline-none focus:border-indigo-400"
          />

          <button
            onClick={(e)=>handleSubmit(e)}
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:scale-[1.02] transition"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6">
          <button
            type="button"
            className="w-full py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition"
          >
            Continue with Google
          </button>
        </div>

        <p className="text-center text-slate-300 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-400 font-semibold hover:text-indigo-300"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;