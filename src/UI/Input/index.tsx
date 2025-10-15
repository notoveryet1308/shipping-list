import styles from "./styles.module.css";

type TInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  inputId: string;

  onInputChange: ({
    inputName,
    inputValue,
  }: {
    inputName: string;
    inputValue: string;
  }) => void;
};

const Input = ({
  placeholder,
  value,
  inputId,
  onInputChange,
  type,
  label,
  error,
}: TInputProps) => {
  const onChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    onInputChange({ inputName: inputId, inputValue: event.target.value });
  };

  return (
    <div className={styles.input_container}>
      <div className={styles.input_field_wrapper}>
        <label className={styles.input_field_label}>{label}</label>
        <input
          name={inputId}
          type={type}
          className={styles.input_field}
          placeholder={placeholder}
          value={value}
          onChange={onChangeHandler}
        />
      </div>
      {!!error && <span className={styles.input_field_error}>{error}</span>}
    </div>
  );
};

export default Input;
