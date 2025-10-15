import { COUNTRY_LIST_WITH_CURRENCY } from "../../constants";
import type { TShippingOrder } from "../../types";
import Input from "../../UI/Input";
import SelectList from "../../UI/SelectList";
import { convertRGBToHex } from "../../utils";
import styles from "./styles.module.css";

type TWrapperProps = {
  shippingOrder: TShippingOrder;
  handleInputChange: ({
    inputName,
    inputValue,
  }: {
    inputName: string;
    inputValue: string;
  }) => void;

  handleSelectChange: ({
    selectValue,
    selectName,
  }: {
    selectName: string;
    selectValue: number;
  }) => void;

  handleValidate: () => void;
};

const Wrapper = ({
  shippingOrder,
  handleInputChange,
  handleSelectChange,
  handleValidate,
}: TWrapperProps) => {
  const { receiverName, boxColor, boxWeight, destinationCountry } =
    shippingOrder;

  return (
    <div className={styles.shipping_order_container}>
      <h3>Create shipping order</h3>
      <div className={styles.shipping_order_input_field_wrapper}>
        <Input
          placeholder="Enter receiver's name"
          value={receiverName.value}
          type="text"
          inputId="receiverName"
          onInputChange={handleInputChange}
          label="Receiver's name"
          error={!receiverName.isValid ? "Please enter correct name" : ""}
        />
        <div className={styles.input_field_combine_wrapper}>
          <Input
            placeholder="Enter package weight"
            value={boxWeight.value}
            type="number"
            inputId="boxWeight"
            onInputChange={handleInputChange}
            label="Package weight"
            error={!boxWeight.isValid ? "Please enter correct weight" : ""}
          />

          <Input
            value={convertRGBToHex(boxColor.value)}
            type="color"
            inputId="boxColor"
            onInputChange={handleInputChange}
            label="Box color"
          />
        </div>
        <SelectList
          value={
            destinationCountry.value ? Number(destinationCountry.value) : ""
          }
          selectId="destinationCountry"
          options={COUNTRY_LIST_WITH_CURRENCY}
          onSelectChange={handleSelectChange}
          placeholder="Select destination country"
          error={!destinationCountry.isValid ? "Please select destination" : ""}
          label="Select destination country"
        />
      </div>
      <button
        className={styles.shipping_order_create_btn}
        onClick={handleValidate}
      >
        Create order
      </button>
    </div>
  );
};

export default Wrapper;
