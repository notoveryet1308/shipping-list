# Shipping Box - View A (Add Box Form)

### Required Fields

- All fields must contain values before saving
- Show error message indicating which fields are required

### Weight Validation

- Empty values and negative values are not permitted
- If invalid value entered: automatically default to "0"
- Validation error shown when attempting to create order with empty or invalid weight

### Validation Timing

- Weight has immediate validation during typing (auto-defaults to "0" for invalid values)
- Full validation triggered when clicking "Create order" button
- Error messages displayed after validation fails

## Code Structure

The shipping order form is built with a separation of concerns - a presentation layer (Wrapper component) and logic layer (custom hooks). State is managed using React's `useState`, with dedicated handler utilities for each input type.

### Architecture

- Two custom hooks: `useShippingOrder` (main hook) and `useShippingOrderHandlerUtils` (utility handlers)
- Keep business logic and UI separate (Wrapper component for presentation)
- Use controlled inputs
- State management via `useState`

### Data Types

```typescript
type TShippingOrder = {
  receiverName: {
    value: string;
    isValid: boolean;
  };
  boxWeight: {
    value: string; // stored as string for input handling
    isValid: boolean;
  };
  boxColor: {
    value: { r: number; g: number; b: number }; // RGB object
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
```

## Implementation Flow

### State Management

1. Create `useState` state for `TShippingOrder` with initial values
2. Update state on field changes:
   - Receiver name change → `receiverNameInputHandler` updates `receiverName.value` and validates
   - Box weight change → `boxWeightInputHandler` updates `boxWeight.value`, validates, and defaults to "0" for invalid values
   - Color change → `boxColorInputHandler` converts hex to RGB and updates `boxColor.value`
   - Destination change → `handleSelectChange` updates `destinationCountry` with value, label, and validation
3. All inputs are controlled components

### Create Order Handler (`handleValidate`)

1. Validate all user inputs using `inputValidationHandler`:
   - Check receiver name is not empty
   - Check box weight is not empty and >= 0
   - Check destination country is selected
2. If validation fails:
   - Update `isValid` flags for each field
   - Show error messages next to invalid fields
3. If validation passes:
   - Calculate shipping cost using `getShippingCost` (weight × destination multiplier, floored)
   - Call `updateShippingList` to add to shipping list
   - Reset form to initial values

## UI Components

### Input Component

- Reusable input with label and error support
- Props: `type, value, onInputChange, error, inputId, label, placeholder`
- Handles text, number, and color input types
- Displays error messages below the input

### SelectList Component (Dropdown)

- Country list from `COUNTRY_LIST_WITH_CURRENCY` constant
- Props: `value, selectId, options, onSelectChange, placeholder, error`
- Shows validation errors when no country selected

### Color Picker

- Native `input type="color"`
- Converts between HEX (for display) and RGB (for storage)
- Uses utility functions: `convertRGBToHex` and `covertHexToRGB`

### Error Messages

- Field-specific error messages:
  - Receiver name: "Please enter correct name"
  - Weight: "Please enter correct weight"
  - Destination: "Please select destination"
- Errors only displayed when `isValid: false`

### Create Order Button

- Button text: "Create order"
- Triggers `handleValidate` on click
- No disabled state - validation happens on click
