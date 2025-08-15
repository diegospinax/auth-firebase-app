import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col w-full h-full">
      <div onClick={() => navigate("/login")} className="" > &lt; Go back to Login</div>
      <div className="flex-1 flex justify-center items-center">Home</div>
    </div>
  );
}
