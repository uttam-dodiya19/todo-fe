import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  type SelectChangeEvent,
} from "@mui/material";

interface IFormDropdownProps {
  value: string;
  onChange: (e: SelectChangeEvent) => void;
  options: { label: string; value: string }[];
  label: string;
}

const FormDropdown = ({
  value,
  onChange,
  options,
  label,
}: IFormDropdownProps) => {
  return (
    <FormControl fullWidth size="small">
      <InputLabel>{label}</InputLabel>
      <Select value={value} label={label} onChange={onChange}>
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default FormDropdown;
