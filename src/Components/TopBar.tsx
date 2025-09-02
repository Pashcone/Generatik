import {
  AppBar,
  Toolbar,
  IconButton,
  useScrollTrigger,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const TopBar = () => {
  const scrolled = useScrollTrigger({ threshold: 20, disableHysteresis: true });

  return (
    <AppBar
      position="fixed"
      elevation={scrolled ? 4 : 0}
      color="primary"
      sx={{ boxShadow: scrolled ? undefined : "none" }}
    >
      <Box
        sx={{
          position: "fixed",
          zIndex: 999,
          top: 64,
          left: 50,
          overflow: "visible",
          width: "50px",
          height: "50px",
          display: { xs: "none", md: "block" },
        }}
      >
        <svg
          style={{
            width: "50px",
            height: "50px",
          }}
          width="200"
          height="200"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 0 H100 A100 100 0 0 0 0 100 Z" fill="#ffffff" />
        </svg>
      </Box>
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          sx={{ mr: 2, display: { md: "none" }, border: "none" }}
          aria-label="open navigation"
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
