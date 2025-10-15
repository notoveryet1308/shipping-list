import { useState } from "react";
import { COUNTRY_LIST_WITH_CURRENCY } from "../../../constants";
import type { TShippingOrder, TUpdateShippingList } from "../../../types";
import useShippingOrderHandlerUtils from "./useShippingOrderHandlerUtils";

const initialShippingOrderValue: TShippingOrder = {
  receiverName: {
    value: "",
    isValid: true,
  },
  boxWeight: {
    value: "",
    isValid: true,
  },
  boxColor: {
    value: { r: 255, g: 255, b: 255 },
  },
  destinationCountry: {
    value: "",
    label: "",
    isValid: true,
  },
  shippingCost: {
    value: 0,
  },
};

const useShippingOrder = ({
  updateShippingList,
}: {
  updateShippingList: TUpdateShippingList;
}) => {
  const [shippingOrder, setShippingOrder] = useState<TShippingOrder>(
    initialShippingOrderValue
  );

  const {
    boxColorInputHandler,
    boxWeightInputHandler,
    inputValidationHandler,
    getShippingCost,
    receiverNameInputHandler,
  } = useShippingOrderHandlerUtils({ setShippingOrder });

  const handleInputChange = ({
    inputName,
    inputValue,
  }: {
    inputName: string;
    inputValue: string;
  }) => {
    if (inputName === "boxWeight") {
      return boxWeightInputHandler({ inputValue });
    }
    if (inputName === "boxColor") {
      return boxColorInputHandler({ inputValue });
    }
    if (inputName === "receiverName") {
      return receiverNameInputHandler({ inputValue });
    }
  };

  const handleSelectChange = ({
    selectValue,
    selectName,
  }: {
    selectName: string;
    selectValue: number;
  }) => {
    console.log({ selectName, selectValue });

    const country = COUNTRY_LIST_WITH_CURRENCY.find(
      (c) => c.value === Number(selectValue)
    );
    if (country) {
      setShippingOrder((prev) => ({
        ...prev,
        [selectName]: {
          value: Number(selectValue),
          label: country.label,
          isValid: !!country,
        },
      }));
    }
  };

  const handleValidate = () => {
    const {
      isValidationErrorFound,
      isReceiverNameValidated,
      isWeightValidated,
    } = inputValidationHandler({
      boxWeight: shippingOrder.boxWeight.value,
      receiverName: shippingOrder.receiverName.value,
    });

    let shippingCostValue = {};

    if (!isValidationErrorFound) {
      const shippingCost = getShippingCost({
        boxWeight: shippingOrder.boxWeight.value,
        destinationCountryPrice: shippingOrder.destinationCountry.value,
      });

      shippingCostValue = { shippingCost: { value: shippingCost } };

      updateShippingList({ ...shippingOrder, ...shippingCostValue });
      handleReset();
    } else {
      setShippingOrder((prev) => ({
        ...prev,
        receiverName: {
          ...prev.receiverName,
          isValid: isReceiverNameValidated,
        },
        boxWeight: {
          ...prev.boxWeight,
          isValid: isWeightValidated,
        },
        destinationCountry: {
          ...prev.destinationCountry,
          isValid: prev.destinationCountry.value !== "",
        },
      }));
    }
  };

  const handleReset = () => {
    setShippingOrder(initialShippingOrderValue);
  };

  return {
    shippingOrder,
    handleInputChange,
    handleSelectChange,
    handleValidate,
    handleReset,
  };
};

export default useShippingOrder;
