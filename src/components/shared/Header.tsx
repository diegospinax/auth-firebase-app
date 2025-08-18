import { logout } from "@infrastructure/firebase/firebase.config";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center py-4 px-8 text-black bg-white border-b border-custom-border">
      <h3 className="text-2xl font-semibold hover:cursor-pointer">Home</h3>
      <div
        className="text-lg font-medium hover:cursor-pointer hover:text-red-600"
        onClick={handleLogout}
      >
        {t("logout", {defaultValue: "Cerrar sesión"})}
      </div>
    </div>
  );
}
