import { createTheme } from "@mui/material";

// Same values as the @theme block in index.css.
const ink = "#17191e";
const muted = "#5d636e";
const rule = "#e2e4e9";
const pen = "#2443b0";

// 44px targets for fingers
const touch = "@media (pointer: coarse)";
const fingerSize = { [touch]: { minWidth: 44, minHeight: 44 } };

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
      styleOverrides: { root: { minHeight: 40, [touch]: { minHeight: 44 } } },
    },
    MuiIconButton: { styleOverrides: { root: fingerSize } },
    MuiCheckbox: { styleOverrides: { root: fingerSize } },
    // narrower than 44 so seven page buttons still fit a 320px screen
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          [touch]: {
            minWidth: 40,
            height: 44,
            margin: 0,
            "&.MuiPaginationItem-ellipsis": { height: "auto" },
          },
        },
      },
    },
    MuiTextField: { defaultProps: { size: "small" } },
    MuiFormControl: { defaultProps: { size: "small" } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#fff",
          [touch]: { minHeight: 44 },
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
          [touch]: { minHeight: 44 },
          "&.Mui-selected, &.Mui-selected:hover": {
            backgroundColor: ink,
            color: "#fff",
          },
        },
      },
    },
  },
});
