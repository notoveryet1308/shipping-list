import styles from "./styles.module.css";

type TSelectListProps<T = string> = Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  "value" | "onChange"
> & {
  label?: string;
  error?: string;
  selectId: string;
  options: { value: T; label: string }[];
  value?: T | "";
  placeholder?: string;
  onSelectChange: ({
    selectName,
    selectValue,
  }: {
    selectName: string;
    selectValue: T;
  }) => void;
};

const SelectList = <T extends string | number>({
  label,
  error,
  selectId,
  options,
  value,
  placeholder,
  onSelectChange,
  ...selectProps
}: TSelectListProps<T>) => {
  const onChangeHandler = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const val =
      typeof value === "number"
        ? Number(event.target.value)
        : event.target.value;
    onSelectChange({ selectName: selectId, selectValue: val as T });
  };

  return (
    <div className={styles.select_container}>
      <div className={styles.select_field_wrapper}>
        {label && <label className={styles.select_field_label}>{label}</label>}
        <select
          name={selectId}
          value={value}
          onChange={onChangeHandler}
          className={styles.select_field}
          {...selectProps}
        >
          {placeholder && !value && (
            <option value="" disabled className={styles.placeholder_option}>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {error && <span className={styles.select_field_error}>{error}</span>}
    </div>
  );
};

export default SelectList;
