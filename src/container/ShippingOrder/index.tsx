import type { TOutletContext } from "../../types";
import useShippingOrder from "./hooks/useShippingOrder";
import Wrapper from "./wrapper";

type TShippingOder = TOutletContext & {};

const ShippingOder = ({ updateShippingList }: TShippingOder) => {
  const {
    handleInputChange,
    handleSelectChange,
    shippingOrder,
    handleValidate,
  } = useShippingOrder({ updateShippingList });

  return (
    <Wrapper
      shippingOrder={shippingOrder}
      handleInputChange={handleInputChange}
      handleSelectChange={handleSelectChange}
      handleValidate={handleValidate}
    />
  );
};

export default ShippingOder;
