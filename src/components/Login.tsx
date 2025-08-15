import React from "react";
import { useNavigate } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div>
      <LanguageSwitcher />
    </div>
  );
}
