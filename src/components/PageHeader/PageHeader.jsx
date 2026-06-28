import { Box, Typography } from "@mui/material";
import HeadsetMicOutlinedIcon from "@mui/icons-material/HeadsetMicOutlined";

import "./PageHeader.scss";

const PageHeader = ({
  title,
  description,
}) => {
  return (
    <Box className="page-header">
      <Box className="header-content">
        <Typography className="page-title">
          {title}
        </Typography>

        <Typography className="page-description">
          {description}
        </Typography>
      </Box>

      <Box className="support-section">
        <HeadsetMicOutlinedIcon className="support-icon" />

        <Box>
          <Typography className="help-text">
            Need Help?
          </Typography>

          <Typography className="support-link">
            Contact Support
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default PageHeader;