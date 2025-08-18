import type { OrderData } from "src/model/OrderData"
import { calculateOrderPrice } from "../calculate-price"

export const mapToOrderHeaderData = (orderData: OrderData) => {
  return {
    title: orderData.title,
    dateCreated: orderData.dateCreated,
    status: orderData.status,
    totalPrice: calculateOrderPrice(orderData.items),
  }
}