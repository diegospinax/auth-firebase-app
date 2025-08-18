import type { Item } from "src/model/OrderData";

export const calculatePricePerItem = (item: Item): number => {
  return item.price * item.quantity;
};

export const calculateOrderPrice = (items: Item[]): number => {
  return items
    .map((item) => calculatePricePerItem(item))
    .reduce((a, b) => a + b, 0);
};
