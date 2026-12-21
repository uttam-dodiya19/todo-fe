import { useState } from "react";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import { Eye, EyeOff } from "lucide-react";
import { Controller } from "react-hook-form";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

export type FormTextFieldProps<T extends FieldValues> = {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
};

export default function FormTextField<T extends FieldValues>({
  name,
  control,
  label,
  type = "text",
  autoComplete,
  required,
}: FormTextFieldProps<T>) {
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === "password";

  const passwordProps = {
    // a revealed password must not be autocorrected or sent to a spellchecker
    htmlInput: { spellCheck: false, autoCapitalize: "none" },
    input: {
      endAdornment: (
        <InputAdornment position="end">
          <IconButton
            edge="end"
            size="small"
            aria-label={revealed ? "Hide password" : "Show password"}
            onClick={() => setRevealed((value) => !value)}
            // keeps the cursor in the field
            onMouseDown={(event) => event.preventDefault()}
          >
            {revealed ? (
              <EyeOff size={18} strokeWidth={1.5} />
            ) : (
              <Eye size={18} strokeWidth={1.5} />
            )}
          </IconButton>
        </InputAdornment>
      ),
    },
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { ref, ...field }, fieldState }) => (
        <TextField
          {...field}
          inputRef={ref}
          label={label}
          type={isPassword && revealed ? "text" : type}
          autoComplete={autoComplete}
          required={required}
          fullWidth
          error={Boolean(fieldState.error)}
          helperText={fieldState.error?.message}
          slotProps={isPassword ? passwordProps : undefined}
        />
      )}
    />
  );
}
