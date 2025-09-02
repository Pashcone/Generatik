import React from "react";
import {
  Box,
  Button,
  Card,
  Chip,
  Menu,
  MenuItem,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloseIcon from "@mui/icons-material/Close";
import DoDisturbIcon from "@mui/icons-material/DoDisturb";
import DiscountOutlinedIcon from "@mui/icons-material/DiscountOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import MenuIcon from "@mui/icons-material/Menu";

function OrderActionsCard() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) =>
    setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  return (
    <Card
      sx={{
        p: 3,
        borderRadius: "16px",
        boxShadow: "0 1px 3px 0 #00000010",
        width: "100%",
        height: "auto",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      
      <Box
        sx={{
          width: { xs: "100%", md: "fit-content" },
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Button startIcon={<ArrowBackIcon />}>Order request</Button>
        <Chip color="completed" label="COMPLETED" />
      </Box>

      <Box
        sx={{
          width: { xs: "100%", md: "fit-content" },
          display: "flex",
          alignItems: "center",
          gap: 2,
          flex: 1,
          justifyContent: { xs: "stretch", md: "flex-end" },
        }}
      >
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
          <Button startIcon={<CloseIcon sx={{ height: "14px" }} />}>
            Cancel order
          </Button>
          <Button startIcon={<DoDisturbIcon sx={{ height: "14px" }} />}>
            Reject order
          </Button>
          <Button startIcon={<DiscountOutlinedIcon sx={{ height: "14px" }} />}>
            Request discount
          </Button>
        </Box>

        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            width: "100%",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#CC369A",
              width: { xs: "100%", md: "auto" },
              flexGrow: 1,
            }}
            startIcon={
              <CheckCircleOutlineOutlinedIcon sx={{ height: "12px" }} />
            }
          >
            Approve Order
          </Button>

          <Button
            variant="contained"
            sx={{
              bgcolor: "#ffffff",
              color: "#777777",
              width: "45px",
              minWidth: 0,
            }}
            aria-label="more actions"
            onClick={handleMenuOpen}
          >
            <MenuIcon />
          </Button>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem onClick={handleMenuClose}>
              <CloseIcon />
              Cancel order
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <DoDisturbIcon />
              Reject order
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <DiscountOutlinedIcon />
              Request discount
            </MenuItem>
          </Menu>
        </Box>

        <Button
          variant="contained"
          sx={{
            backgroundColor: "#CC369A",
            display: { xs: "none", md: "inline-flex" },
          }}
          startIcon={<CheckCircleOutlineOutlinedIcon />}
        >
          Approve Order
        </Button>
      </Box>
    </Card>
  );
}

export default OrderActionsCard;
