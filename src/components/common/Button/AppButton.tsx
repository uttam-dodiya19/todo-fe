import { Button, type ButtonProps } from "@mui/material";

export function AppButton(props: ButtonProps) {
  return <Button variant="contained" color="primary" size="medium" {...props} />;
}
