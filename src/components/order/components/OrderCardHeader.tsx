import { FiCalendar } from "react-icons/fi";
import StatusBadge from "src/helpers/StatusBadge";
import type { Status } from "src/model/OrderData";

interface OrderCardHeaderData {
  title: string;
  dateCreated: Date;
  status: Status;
  totalPrice: number;
}

interface Props {
  data: OrderCardHeaderData;
}

export default function OrderCardHeader({ data }: Props) {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-xl font-medium"> {data.title} </h3>
        <div className="text-sm flex gap-2 items-center">
          <FiCalendar size={"16px"} /> {data.dateCreated.toDateString()}
        </div>
      </div>
      <div className="flex gap-3 items-center">
        <StatusBadge status={data.status}/>
        <span className="text-lg font-semibold">
          ${data.totalPrice.toFixed(2)}
        </span>
      </div>
    </div>
  );
}
