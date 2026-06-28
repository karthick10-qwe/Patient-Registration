import { Box, Typography } from "@mui/material";
import {
  useNavigate,
  useLocation,
} from "react-router-dom";

import PersonIcon from "@mui/icons-material/Person";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import DescriptionIcon from "@mui/icons-material/Description";
import FactCheckIcon from "@mui/icons-material/FactCheck";

import { usePatient } from "../../context/PatientContext";

import "./Sidebar.scss";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { patientData } =
    usePatient();

  const completedSteps =
    patientData?.completedSteps ||
    [];

  const steps = [
    {
      label:
        "Personal Information",
      icon: <PersonIcon />,
      path: "/personal-information",
      enabled: true,
    },
    {
      label:
        "Additional Information",
      icon: (
        <MedicalServicesIcon />
      ),
      path:
        "/additional-information",
      enabled:
        completedSteps.includes(
          "personalInformation"
        ),
    },
    {
      label: "Medical History",
      icon: (
        <HealthAndSafetyIcon />
      ),
      path: "/medical-history",
      enabled:
        completedSteps.includes(
          "additionalInformation"
        ),
    },
    {
      label:
        "Insurance Information",
      icon: <DescriptionIcon />,
      path:
        "/insurance-information",
      enabled:
        completedSteps.includes(
          "medicalHistory"
        ),
    },
    {
      label: "Health Records",
      icon: <DescriptionIcon />,
      path: "/health-records",
      enabled:
        completedSteps.includes(
          "insuranceInformation"
        ),
    },
    {
      label:
        "Review & Complete",
      icon: <FactCheckIcon />,
      path:
        "/review-complete",
      enabled:
        completedSteps.includes(
          "healthRecords"
        ),
    },
  ];

  return (
    <Box className="sidebar-menu">
      {steps.map((step) => (
        <Box
          key={step.label}
          onClick={() => {
            if (
              !step.enabled
            )
              return;

            navigate(step.path);
          }}
          className={`menu-item ${
            location.pathname ===
            step.path
              ? "active"
              : ""
          } ${
            !step.enabled
              ? "disabled"
              : ""
          }`}
        >
          <Box className="menu-content">
            {step.icon}

            <Typography>
              {step.label}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default Sidebar;