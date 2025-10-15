import type { TShippingOrder } from "../../../types";
import { covertHexToRGB } from "../../../utils";

const useShippingOrderHandlerUtils = ({
  setShippingOrder,
}: {
  setShippingOrder: React.Dispatch<React.SetStateAction<TShippingOrder>>;
}) => {
  const receiverNameInputHandler = ({ inputValue }: { inputValue: string }) => {
    setShippingOrder((prev) => ({
      ...prev,
      receiverName: {
        value: inputValue,
        isValid: !prev.receiverName.isValid ? !!inputValue : true,
      },
    }));
    return;
  };
  const boxWeightInputHandler = ({ inputValue }: { inputValue: string }) => {
    const numValue = Number(inputValue);
    const isValidWeight = !isNaN(numValue) && numValue >= 0;
    setShippingOrder((prev) => ({
      ...prev,
      boxWeight: {
        value: isValidWeight ? inputValue : "0",
        isValid: isValidWeight,
      },
    }));
    return;
  };

  const boxColorInputHandler = ({ inputValue }: { inputValue: string }) => {
    const { r, g, b } = covertHexToRGB(inputValue);
    setShippingOrder((prev) => ({
      ...prev,
      boxColor: {
        value: { r, b, g },
      },
    }));
    return;
  };

  const inputValidationHandler = ({
    boxWeight,
    receiverName,
  }: {
    boxWeight: string;
    receiverName: string;
  }) => {
    const isWeightValidated = boxWeight !== "" && Number(boxWeight) >= 0;
    const isReceiverNameValidated = receiverName.trim() !== "";

    const isValidationErrorFound =
      !isReceiverNameValidated || !isWeightValidated;

    return {
      isValidationErrorFound,
      isWeightValidated,
      isReceiverNameValidated,
    };
  };

  const getShippingCost = ({
    boxWeight,
    destinationCountryPrice,
  }: {
    boxWeight: string;
    destinationCountryPrice: string;
  }) => {
    const boxWeightNum = Number(boxWeight);
    const destinationCountryPriceNum = Number(destinationCountryPrice);

    const shippingCost = Math.floor(boxWeightNum * destinationCountryPriceNum);

    return `${shippingCost}`;
  };

  return {
    inputValidationHandler,
    boxWeightInputHandler,
    boxColorInputHandler,
    getShippingCost,
    receiverNameInputHandler,
  };
};

export default useShippingOrderHandlerUtils;
