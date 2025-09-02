import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  Toolbar
} from "@mui/material";

const MINI_WIDTH = 50; 


const SideNav = () => {
  const nav = (
    <div>
      <Toolbar />
      <List sx={{ mt: 2 }}>
        {[
          { key: "dashboard", label: "Dashboard", icon: <h1>D</h1> },
          { key: "settings", label: "Settings", icon: <h1>S</h1> },
          { key: "profile", label: "Profile", icon: <h1>P</h1> },
        ].map((item) => (
          <ListItem key={item.key} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: MINI_WIDTH }, flexShrink: { sm: 0 } }}
      aria-label="sidebar navigation"
    >
      <Drawer
        variant="temporary"
        ModalProps={{ keepMounted: true }}
      >
        {nav}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "none", md: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            border: "none",
            boxShadow: "none",
            overflowX: "hidden",
            width: MINI_WIDTH
          },
        }}
        open
      >
        {nav}
      </Drawer>
    </Box>
  );
};

export default SideNav;
