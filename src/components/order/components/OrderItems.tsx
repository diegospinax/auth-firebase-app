import { useTranslation } from "react-i18next";
import { FiBox } from "react-icons/fi";
import { calculatePricePerItem } from "src/helpers/calculate-price";
import type { Item } from "src/model/OrderData";

interface Props {
  items: Item[];
}

export default function OrderItems({ items }: Props) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2 items-center">
        <FiBox size={"16px"} />
        <span className="font-medium">
          {t("order.card.products", { defaultValue: "Productos" })}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {items.map((item: Item, index: number) => (
          <div key={index} className="flex justify-between px-3 py-2 bg-custom-distinct rounded-md">
            <span>
              {item.name} x{item.quantity}
            </span>
            <span className="font-medium">
              ${calculatePricePerItem(item).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
