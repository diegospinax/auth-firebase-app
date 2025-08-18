export type Status = "delivered" | "pending";

export interface Item {
  name: string;
  quantity: number;
  price: number;
}

export interface Address {
  street: string;
  number: string;
  city: string;
}

export interface OrderData {
  id: string;
  title: string;
  dateCreated: Date;
  status: Status;
  items: Item[];
  address: Address;
}