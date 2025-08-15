import {
  auth
} from "@infrastructure/firebase/firebase.config";
import { useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { useTranslation } from "react-i18next";
import { Navigate } from "react-router-dom";
import AuthForm from "./AuthForm";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Login() {
  const { t } = useTranslation();
  const [user] = useAuthState(auth);

  // Montón de estados preocupantes
  const [isRegistering, setIsRegistering] = useState(false);

  return (
    <div className="mx-auto w-[456px] border rounded-md border-neutral-300 shadow-lg bg-white mt-12 p-6">
      <LanguageSwitcher />
      <h2 className="text-center text-[32px] font-semibold mb-3">
        {isRegistering
          ? t("actions.register", { defaultValue: "Registrarse" })
          : t("login", { defaultValue: "Iniciar sesión" })}
      </h2>

      {user ? (
        <Navigate to="/" />
      ) : (
        <AuthForm isRegistering={isRegistering} setIsRegistering={setIsRegistering}></AuthForm>
      )}
    </div>
  );
}
