import type { Status } from "src/model/OrderData";
import { capitalize } from "./capitalize-text";
import { useTranslation } from "react-i18next";

interface Props {
  status: Status;
}

export default function StatusBadge({ status }: Props) {
  const { t } = useTranslation();

  const layoutClasses = "py-1 px-2 font-semibold text-white rounded-md text-xs";
  const bgColor =  {
    'pending': "bg-yellow-600",
    'delivered': "bg-emerald-700"
  }

  const translatedStatus: string = t(`order.status.${status}`, {defaultValue: status});

  return (
    <span className={`${layoutClasses} ${bgColor[status]} `}>
      {capitalize(translatedStatus)}
    </span>
  );
}
