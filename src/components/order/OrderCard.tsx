import { mapToOrderHeaderData } from "src/helpers/mapper/order-header-mapper";
import type { OrderData } from "src/model/OrderData";
import OrderCardHeader from "./components/OrderCardHeader";
import OrderItems from "./components/OrderItems";
import { FiMapPin } from "react-icons/fi";
import { useTranslation } from "react-i18next";

interface Props {
  orderData: OrderData;
}

export default function OrderCard({ orderData }: Props) {
  const { t } = useTranslation();

  return (
    <div className="w-1/3 mx-auto bg-white border border-custom-border rounded-md p-6">
      <div className="mb-4">
        <OrderCardHeader data={mapToOrderHeaderData(orderData)} />
      </div>

      <OrderItems items={orderData.items} />

      <hr className="border-custom-border my-4" />

      <div className="mb-4">
        <div className="flex gap-2 items-center mb-2">
          <FiMapPin size="16px" />
          <span className="font-medium">
            {t("order.card.address.label", {
              defaultValue: "Dirección de envío",
            })}
          </span>
        </div>
        <span>
          {t("order.card.address.street", { defaultValue: "Calle" })}{" "}
          {orderData.address.street} #{orderData.address.number},{" "}
          {orderData.address.city}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-medium">
          {t("order.card.tracking_number", {
            defaultValue: "Número de seguimiento",
          })}
        </span>
        <p className="text-sm font-mono">{orderData.id}</p>
      </div>
    </div>
  );
}
