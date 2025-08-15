import { auth, logout } from "@infrastructure/firebase/firebase.config";
import { useAuthState } from "react-firebase-hooks/auth";
import { Navigate, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [user] = useAuthState(auth);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (user) {
    return (
      <div className="flex flex-col w-full h-full">
        <div onClick={handleLogout} className="">
          {" "}
          &lt; Go back to Login
        </div>
        <div className="flex-1 flex justify-center items-center">Home</div>
      </div>
    );
  } else {
    return <Navigate to="/login" />
  }
}
