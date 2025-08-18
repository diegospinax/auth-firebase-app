import Home from "@components/Home";
import Login from "@components/Login";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <div className="h-svh w-full flow-root">
        <Routes>
          <Route index element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
    </div>
  );
}

export default App;
