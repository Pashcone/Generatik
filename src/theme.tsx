import { createTheme } from "@mui/material";

declare module "@mui/material/Chip" {
  interface ChipPropsColorOverrides {
    pending: true;
    rejected: true;
    approved: true;
    price: true;
    completed: true;
  }
}

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#000" },
    secondary: { main: "#CC369A" },
    background: { default: "#22222" },

    text: {
      primary: "#000000",
      secondary: "#6A7282",
    },
  },

  components: {
    MuiToolbar: {
      styleOverrides: {
        root: {},
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          border: "none",
        },
        colorPrimary: {
          backgroundColor: "#fefefe",
        },
        positionFixed: {
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 10,
          bgColor: "#333333",
          overflow: "hidden",
          width: "220px",
          boxShadow: "0 1px 3px 5 #00000001",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          gap: 10,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 1px 3px 0 rgba(0,0,0,0.10)",
          borderRadius: 9,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableRipple: true,
      },

      variants: [
        {
          props: { variant: "text" },
          style: {
            textTransform: "none",
            color: "#4A5A6B",
            "&:hover": {
              backgroundColor: "#4A5A6B0F", // example hover
            },
          },
        },
      ],
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          // color:
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ ownerState }) => {
          const { color } = ownerState;

          return {
            paddingLeft: 8,
            paddingRight: 8,
            paddingTop: 2,
            paddingBottom: 2,
            borderRadius: 8,
            border: 0,
            height: 23,

            ...(color === "completed" && {
              backgroundColor: "#DBFCE7",
              color: "#008236",
            }),
            ...(color === "pending" && {
              backgroundColor: "#ECEEF2",
              color: "#000",
            }),
            ...(color === "rejected" && {
              backgroundColor: "#D4183D",
              color: "#fff",
            }),
            ...(color === "approved" && {
              backgroundColor: "#030213",
              color: "#fff",
            }),
            ...(color === "price" && {
              backgroundColor: "#DBFCE7",
              color: "#00A63E",
              borderRadius: 100,
            }),
          };
        },
        label: ({ ownerState }) => ({
          fontSize: "12px",
          fontWeight: ownerState.color === "price" ? 300 : 300,
          letterSpacing: 1,
          lineHeight: 1.75,
          textTransform: "none",
          padding: 0,
        }),
        icon: {
          marginRight: 4,
          marginLeft: -2,
        },
        sizeSmall: {
          height: 22,
          fontSize: "0.75rem",
          fontWeight: 500,
          lineHeight: 1.66,
          minWidth: 22,
          padding: "0 8px",
          borderRadius: 7,
        },
      },
    },
  },
  typography: {
    fontFamily: 'sf-pro, "Helvetica Neue", Arial, sans-serif',
    fontWeightRegular: 300,
    fontWeightMedium: 500,
    fontWeightBold: 700,
  },
});

export { theme };
