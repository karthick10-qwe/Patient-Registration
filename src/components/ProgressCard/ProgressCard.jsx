import {
  Box,
  Typography,
  LinearProgress,
} from "@mui/material";

import { usePatient } from "../../context/PatientContext";

import "./ProgressCard.scss";

const ProgressCard = () => {
  const { patientData } =
    usePatient();

  const progress =
    patientData.profileProgress || 0;

  return (
    <Box className="progress-card">
      <Typography className="progress-title">
        Profile Progress
      </Typography>

      <Typography className="progress-percentage">
        {progress}% Complete
      </Typography>

      <LinearProgress
        variant="determinate"
        value={progress}
      />

      <Typography className="progress-time">
        Estimated Time: 2-3 Minutes
      </Typography>
    </Box>
  );
};

export default ProgressCard;