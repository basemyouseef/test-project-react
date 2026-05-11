import React, { useContext } from "react";
import { ColorModeContext } from "../../theme";
import { Container, IconButton, useTheme } from "@mui/material";
import { DarkModeOutlined, ExpandMore, LightModeOutlined } from "@mui/icons-material";
import FacebookIcon from '@mui/icons-material/Facebook';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LinkIcon from '@mui/icons-material/Link';
import "./Header.css";
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';

const options = [
  'EN',
  'AR',
];



function Header1() {
  const colorMode = useContext(ColorModeContext);
  const theme = useTheme();

    const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const open = Boolean(anchorEl);
  const handleClickListItem = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (event, index) => {
    setSelectedIndex(index);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
<div className="Header_1">
  <div className="container">
    <div className="header1">

      <div className="content">
        <span>Basem Store</span>
        <p>Welcom to Our Website</p>
      </div>
      <div className="Header_icons">
              <div className="Mo0de">
      <div className="Mode">
      {theme.palette.mode === "light" ? (
        <IconButton
          onClick={() => {
            localStorage.setItem(
              "mode",
              theme.palette.mode === "dark" ? "light" : "dark"
            );
            colorMode.toggleColorMode();
          }}
          color="inherit"
        >
          <LightModeOutlined />
        </IconButton>
      ) : (
        <IconButton
          onClick={() => {
            localStorage.setItem(
              "mode",
              theme.palette.mode === "dark" ? "light" : "dark"
            );
            colorMode.toggleColorMode();
          }}
          color="inherit"
        >
          <DarkModeOutlined />
        </IconButton>
      )}
    </div>

      </div>
          <div className="Matrial_icons">
     <a
        href="https://www.facebook.com/basem.yousef.5243/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FacebookIcon style={{ color: "#1877f2"}} />
      </a>


             <a
        href="https://wa.me/201287446788" 
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon style={{ color: "#25d366"}} />
      </a>


        <a
        href="https://www.linkedin.com/in/YourProfile"
        target="_blank"
        rel="noopener noreferrer"
      >
        <LinkIcon  style={{ color: "#0a66c2"}} />
      </a>
    </div>
    <div>
      <List
        component="nav"
        aria-label="Device settings"
        sx={{'.MuiTypography-root':{color:"white"},px:"1"  }}
      >
        <ListItemButton
          id="lock-button"
          aria-haspopup="listbox"
          aria-controls="lock-menu"
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClickListItem}
        >
          <ExpandMore style={{ color: "white" }} />
          <ListItemText
            secondary={options[selectedIndex]}
          />
        </ListItemButton>
      </List>
      <Menu
        id="lock-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'lock-button',
            role: 'listbox',
          },
        }}
      >
        {options.map((option, index) => (
          <MenuItem
            key={option}
            selected={index === selectedIndex}
            onClick={(event) => handleMenuItemClick(event, index)}
          >
            {option}
          </MenuItem>
        ))}
      </Menu>
    </div>
      </div>
    </div>
  </div>
</div>


  );
}

export default Header1;
