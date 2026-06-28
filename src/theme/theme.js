import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0F8B8D",
    },
    secondary: {
      main: "#2D3748",
    },
    success: {
      main: "#22C55E",
    },
    error: {
      main: "#EF4444",
    },
    background: {
      default: "#F8FAFC",
      paper: "#FFFFFF",
    },
  },

  typography: {
    fontFamily: [
      "Inter",
      "sans-serif",
    ].join(","),

    h4: {
      fontWeight: 700,
      fontSize: "28px",
    },

    h5: {
      fontWeight: 600,
      fontSize: "24px",
    },

    h6: {
      fontWeight: 600,
      fontSize: "20px",
    },

    body1: {
      fontSize: "16px",
      fontWeight: 400,
    },

    body2: {
      fontSize: "14px",
      fontWeight: 400,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
      fontSize: "14px",
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 24px",
          boxShadow: "none",
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        fullWidth: true,
        variant: "outlined",
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow:
            "0px 4px 12px rgba(0,0,0,0.08)",
        },
      },
    },
  },
});

export default theme;