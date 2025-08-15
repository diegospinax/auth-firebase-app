import { changeLanguage } from "@infrastructure/i18n/i18n.config";
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const notSelectedClasses = "bg-white text-gray-500 hover:bg-neutral-500 border-gray-500 hover:text-white";
  const selectedClasses = "bg-blue-600 text-white border-blue-600 hover:bg-blue-800";

  return (
    <div className="w-full mb-3">
      <div className="flex mx-auto w-max h-[31px] text-sm">
        <button
          onClick={() => changeLanguage("en")}
          className={`px-2 py-1 cursor-pointer rounded rounded-r-none border border-r-0 ${
            i18n.language === "en" ? selectedClasses : notSelectedClasses
          }` }
        >
          🇬🇧 EN
        </button>
        <button
          onClick={() => changeLanguage("es")}
          className={`px-2 py-1 cursor-pointer border ${
            i18n.language === "es" ? selectedClasses : notSelectedClasses
          }`}
        >
          🇪🇸 ES
        </button>
        <button
          onClick={() => changeLanguage("fr")}
          className={`px-2 py-1 cursor-pointer rounded rounded-l-none border border-l-0 ${
            i18n.language === "fr" ? selectedClasses : notSelectedClasses
          }`}
        >
          🇫🇷 FR
        </button>
      </div>
    </div>
  );
}
