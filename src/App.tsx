import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "@components/Home";
import Login from "@components/Login";
import AuthForm from "@components/AuthForm";

function App() {
  return (
    <div className="h-vh w-vw">
      <Routes>
        <Route index element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/auth" element={<AuthForm />} />
      </Routes>
    </div>
  );
}

export default App;
