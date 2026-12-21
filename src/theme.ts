import { createTheme } from "@mui/material";

// Same values as the @theme block in index.css.
const ink = "#17191e";
const muted = "#5d636e";
const rule = "#e2e4e9";
const pen = "#2443b0";

export const appTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: pen },
    background: { default: "#f0f1f4", paper: "#ffffff" },
    text: { primary: ink, secondary: muted },
    divider: rule,
  },
  typography: {
    fontFamily: '"Schibsted Grotesk", system-ui, sans-serif',
    button: { textTransform: "none", fontWeight: 500 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButtonBase: {
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            outline: `2px solid ${pen}`,
            outlineOffset: 2,
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 40 } },
    },
    MuiTextField: { defaultProps: { size: "small" } },
    MuiFormControl: { defaultProps: { size: "small" } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#fff",
          // Chrome tints only the <input> it autofills; tint the whole field to match
          "&:has(input:-webkit-autofill)": { backgroundColor: "#e8f0fe" },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          backgroundColor: "#fff",
          "&.Mui-selected, &.Mui-selected:hover": {
            backgroundColor: ink,
            color: "#fff",
          },
        },
      },
    },
  },
});
