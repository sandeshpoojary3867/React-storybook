export type CheckboxProps = {
  label?: string;
  checked?: boolean;
  disabled: boolean;
  onChange?: (checked: boolean) => void;
};
const CheckBox: React.FC<CheckboxProps> = ({
  label,
  checked = false,
  disabled = false,
  onChange,
}) => {
  return (
    <label>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      {label && (
        <span className={disabled ? "text-gray-400" : "text-black"}>
          {label}
        </span>
      )}
    </label>
  );
};
export default CheckBox;
