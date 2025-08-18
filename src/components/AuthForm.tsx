import {
  loginWithEmail,
  loginWithGoogle,
  registerWithEmail,
  type UserRegisterData,
} from "@infrastructure/firebase/firebase.config";
import { useState, type FormEvent, type SetStateAction } from "react";
import { useTranslation } from "react-i18next";

interface Props {
  setIsRegistering: (value: boolean) => void;
  isRegistering: boolean;
}

export default function AuthForm({ isRegistering, setIsRegistering }: Props) {
  const { t } = useTranslation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [error, setError] = useState(null);

  const handleAuth = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    try {
      if (isRegistering) {
        if (!name.trim())
          throw new Error(
            t("errors.requiredName", {
              defaultValue: "El nombre es obligatorio.",
            })
          );
        if (!maritalStatus)
          throw new Error(
            t("errors.requiredMarital", {
              defaultValue: "Selecciona tu estado civil.",
            })
          );
        if (password.length < 6)
          throw new Error(
            t("errors.passwordMin", {
              defaultValue: "La contraseña debe tener al menos 6 caracteres.",
            })
          );

        const userData: UserRegisterData = {
          name: name.trim(),
          email,
          password,
          maritalStatus,
        };
        await registerWithEmail(userData);
      } else {
        await loginWithEmail(email, password);
      }
    } catch (error) {
      setError(error as SetStateAction<null>);
    }
  };

  return (
    <form onSubmit={handleAuth}>
      {isRegistering && (
        <>
          <div className="mb-3">
            <label className="mb-3 flex flex-col">
              {t("fields.name", { defaultValue: "Nombre" })}
            </label>
            <input
              type="text"
              className="px-3 py-1.5 rounded-md border border-gray-300 w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("placeholders.name", {
                defaultValue: "Tu nombre",
              })}
            />
          </div>

          <div className="mb-3">
            <label className="mb-3 flex flex-col">
              {t("fields.maritalStatus", {
                defaultValue: "Estado Civil",
              })}
            </label>
            <select
              className="px-3 py-1.5 rounded-md border border-gray-300 w-full"
              value={maritalStatus}
              onChange={(e) => setMaritalStatus(e.target.value)}
            >
              <option value="">
                {t("placeholders.selectMarital", {
                  defaultValue: "Seleccione…",
                })}
              </option>
              <option value="single">
                {t("marital.single", { defaultValue: "Soltero/a" })}
              </option>
              <option value="married">
                {t("marital.married", { defaultValue: "Casado/a" })}
              </option>
              <option value="cohabiting">
                {t("marital.cohabiting", { defaultValue: "Unión libre" })}
              </option>
              <option value="divorced">
                {t("marital.divorced", { defaultValue: "Divorciado/a" })}
              </option>
              <option value="widowed">
                {t("marital.widowed", { defaultValue: "Viudo/a" })}
              </option>
              <option value="other">
                {t("marital.other", { defaultValue: "Otro" })}
              </option>
            </select>
          </div>
        </>
      )}

      <div className="mb-3 flex flex-col">
        <label className="mb-2">
          {t("fields.email", { defaultValue: "Correo Electrónico" })}
        </label>
        <input
          type="email"
          className="px-3 py-1.5 rounded-md border border-gray-300"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("placeholders.email", {
            defaultValue: "correo@dominio.com",
          })}
        />
      </div>

      <div className="mb-3 flex flex-col">
        <label className="mb-2">
          {t("fields.password", { defaultValue: "Contraseña" })}
        </label>
        <input
          type="password"
          className="px-3 py-1.5 rounded-md border border-gray-300"
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t("placeholders.password", {
            defaultValue: "Mínimo 6 caracteres",
          })}
        />
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <button
        type="submit"
        className="w-full h-[38px] rounded-md bg-blue-400 hover:bg-blue-500 text-white px-3 py-1.5 mt-1"
      >
        {isRegistering
          ? t("actions.register", { defaultValue: "Registrarse" })
          : t("actions.signIn", { defaultValue: "Ingresar" })}
      </button>

      <button
        type="button"
        className="w-full my-4 underline text-blue-600"
        onClick={() => setIsRegistering(!isRegistering)}
      >
        {isRegistering
          ? t("labels.alreadyAccount", {
              defaultValue: "¿Ya tienes cuenta? Inicia sesión",
            })
          : t("labels.noAccount", {
              defaultValue: "¿No tienes cuenta? Regístrate",
            })}
      </button>

      <button
        onClick={loginWithGoogle}
        type="button"
        className="w-full h-[38px] rounded-md bg-[#212529] text-white px-3 py-1.5 mt-1"
      >
        {t("actions.signInWithGoogle", {
          defaultValue: "Iniciar sesión con Google",
        })}
      </button>
    </form>
  );
}
