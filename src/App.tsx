import * as React from "react";
import { Box, CssBaseline } from "@mui/material";

import TopBar from "./Components/TopBar";
import SideNav from "./Components/SideNavBar";
import OrderPage from "./Pages/OrderPage";
import "./fonts.css";

const App: React.FC = () => {



  return (
    <Box sx={{ display: "flex", position: "relative" }}>
      <CssBaseline />
      <TopBar/>
      <SideNav />
      <Box
        component="main"
        sx={{
          mt: 8,
          flexGrow: 1,
          bgcolor: "#f7f7fb",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}
      >
        <OrderPage/>
      </Box>
    </Box>
  );
};

export default App;
