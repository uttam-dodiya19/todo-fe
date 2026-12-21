import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  type SelectChangeEvent,
} from "@mui/material";
import { useId } from "react";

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
  const labelId = useId();

  return (
    <FormControl fullWidth size="small">
      <InputLabel id={labelId}>{label}</InputLabel>
      <Select labelId={labelId} value={value} label={label} onChange={onChange}>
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
