import { auth } from "@infrastructure/firebase/firebase.config";
import { useAuthState } from "react-firebase-hooks/auth";
import { Navigate } from "react-router-dom";
import Header from "./shared/Header";
import OrderCard from "./order/OrderCard";
import type { OrderData } from "src/model/OrderData";
import { useTranslation } from "react-i18next";

export default function Home() {
  const [user] = useAuthState(auth);
  const { t } = useTranslation();

  const data: OrderData[] = [
    {
      id: "TRK123456789",
      title: "Pedido ORD-2024-001",
      dateCreated: new Date(),
      status: "pending",
      address: {
        city: "Bogotá",
        number: "54-10",
        street: "161",
      },
      items: [
        { name: "Aceite de Lavanda Orgánico", price: 12.5, quantity: 2 },
        { name: "Té de Manzanilla Premium", price: 18.5, quantity: 1 },
        { name: "Tintura de Equinácea", price: 21, quantity: 1 },
      ],
    },
    {
      id: "TRK123456789",
      title: "Pedido ORD-2024-001",
      dateCreated: new Date(),
      status: "delivered",
      address: {
        city: "Bogotá",
        number: "54-10",
        street: "161",
      },
      items: [
        { name: "Aceite de Lavanda Orgánico", price: 12.5, quantity: 2 },
        { name: "Té de Manzanilla Premium", price: 18.5, quantity: 1 },
        { name: "Tintura de Equinácea", price: 21, quantity: 1 },
      ],
    },
  ];

  if (user) {
    return (
      <div className="flex flex-col w-full h-full">
        <div className="w-full">
          <Header />
        </div>
        <div className="flex-1 bg-custom-bg py-8 flex flex-col gap-3">
          <h1 className="px-8 font-medium text-2xl">
            {t("order.label", { defaultValue: "Mis Ordenes" })}
          </h1>
          {data.map((data: OrderData, index: number) => (
            <OrderCard orderData={data} key={index} />
          ))}
        </div>
      </div>
    );
  } else {
    return <Navigate to="/login" />;
  }
}
