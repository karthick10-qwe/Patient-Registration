import { Box } from "@mui/material";

import Logo from "../components/Logo/Logo";
import Sidebar from "../components/Sidebar/Sidebar";
import ProgressCard from "../components/ProgressCard/ProgressCard";

import "./MainLayout.scss";

const MainLayout = ({ children }) => {
  return (
    <Box className="main-layout">
      <Box className="sidebar-section">
        <Logo />

        <Sidebar />

        <ProgressCard />
      </Box>

      <Box className="content-section">
        {children}
      </Box>
    </Box>
  );
};

export default MainLayout;