import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from "@mui/material";
import { Controller } from "react-hook-form";
import { useId } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

export type SelectFieldProps<T extends FieldValues> = {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
  options: { value: string; label: string }[];
};

export default function SelectField<T extends FieldValues>({
  name,
  control,
  label,
  options,
}: SelectFieldProps<T>) {
  const labelId = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <FormControl fullWidth error={Boolean(fieldState.error)}>
          <InputLabel id={labelId}>{label}</InputLabel>
          <Select {...field} labelId={labelId} label={label}>
            {options.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
          {fieldState.error && <FormHelperText>{fieldState.error.message}</FormHelperText>}
        </FormControl>
      )}
    />
  );
}