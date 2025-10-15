import type { TShippingOrder } from "../../types";
import styles from "./styles.module.css";

const Wrapper = ({ shippingList = [] }: { shippingList: TShippingOrder[] }) => {
  if (shippingList.length === 0) {
    return (
      <div className={styles.empty_state}>
        <p>No shipping orders yet</p>
      </div>
    );
  }

  return (
    <div className={styles.shipping_list_table}>
      <table>
        <thead>
          <tr>
            <th>Receiver Name</th>
            <th>Weight</th>
            <th>Color</th>
            <th>Destination</th>
            <th>Cost</th>
          </tr>
        </thead>
        <tbody>
          {shippingList.map((order, index) => {
            const { r, g, b } = order.boxColor.value;

            return (
              <tr key={index}>
                <td>{order.receiverName.value}</td>
                <td>{order.boxWeight.value} kg</td>
                <td>
                  <div
                    className={styles.color_box}
                    style={{
                      backgroundColor: `rgb(${r}, ${g}, ${b})`,
                    }}
                  ></div>
                </td>
                <td>{order.destinationCountry.label}</td>
                <td>{order.shippingCost.value} INR</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Wrapper;
