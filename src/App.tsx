import { Outlet } from "react-router";
import NavHeader from "./components/NavHeader";
import { useCallback, useState } from "react";
import type { TShippingOrder, TOutletContext } from "./types";
import styles from "./app.module.css";

const useShippingBoxData = () => {
  const [shippingList, setShippingList] = useState<TShippingOrder[]>([]);
  console.log({ shippingList });

  const updateShippingList = useCallback((shippingData: TShippingOrder) => {
    setShippingList((prev) => [...prev, shippingData]);
  }, []);

  return { shippingList, updateShippingList };
};

function App() {
  const { shippingList, updateShippingList } = useShippingBoxData();

  return (
    <div className={styles.appContainer}>
      <NavHeader />
      <div>
        <Outlet
          context={
            { shippingList, updateShippingList } satisfies TOutletContext
          }
        />
      </div>
    </div>
  );
}

export default App;
