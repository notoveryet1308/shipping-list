import { useOutletContext } from "react-router";
import ShippingOder from "../container/ShippingOrder";
import type { TOutletContext } from "../types";

const CreateShippingOrder = () => {
  const { shippingList, updateShippingList } =
    useOutletContext<TOutletContext>();

  return (
    <ShippingOder
      shippingList={shippingList}
      updateShippingList={updateShippingList}
    />
  );
};

export default CreateShippingOrder;
