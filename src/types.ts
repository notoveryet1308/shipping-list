export type TShippingOrder = {
  receiverName: {
    value: string;
    isValid: boolean;
  };
  boxWeight: {
    value: string;
    isValid: boolean;
  };
  boxColor: {
    value: { r: number; g: number; b: number };
  };
  destinationCountry: {
    value: string; // cost per kg
    label: string; // country name
    isValid: boolean;
  };
  shippingCost: {
    value: number; // calculated on save: weight × destination multiplier
  };
};

export type TOutletContext = {
  shippingList: TShippingOrder[];
  updateShippingList: TUpdateShippingList;
};

export type TUpdateShippingList = (shippingData: TShippingOrder) => void;
