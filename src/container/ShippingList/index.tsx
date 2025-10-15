import type { TOutletContext } from "../../types";
import Wrapper from "./wrapper";
import styles from "./styles.module.css";

type TShippingList = Omit<TOutletContext, "updateShippingList">;

const ShippingList = ({ shippingList }: TShippingList) => {
  return (
    <div className={styles.shipping_list_container}>
      <Wrapper shippingList={shippingList} />
    </div>
  );
};

export default ShippingList;
