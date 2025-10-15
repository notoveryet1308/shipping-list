import { useOutletContext } from "react-router";
import ShippingList from "../container/ShippingList";
import type { TOutletContext } from "../types";

const ViewShippingList = () => {
  const { shippingList } = useOutletContext<TOutletContext>();
  return <ShippingList shippingList={shippingList} />;
};

export default ViewShippingList;
