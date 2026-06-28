import { Box } from "@mui/material";

import logo from "../../assets/images/logo.png";

import "./Logo.scss";

const Logo = () => {
  return (
    <Box className="logo-container">
      <img
        src={logo}
        alt="MediConnect"
        className="logo-image"
      />
    </Box>
  );
};

export default Logo;