import React, { useState } from "react";

import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";

import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

import { useNavigate } from "react-router-dom";

import { usePatient } from "../../context/PatientContext";

import logo from "../../assets/images/logo.png";

import "./PatientSuccess.scss";

const PatientSuccess = () => {
  const navigate = useNavigate();

  const [openSnackbar, setOpenSnackbar] =
    useState(false);

  const {
    patientData,
    clearPatientData,
    updateSection,
  } = usePatient();

  const patientId =
    patientData?.reviewComplete
      ?.patientId ||
    "PAT-7N6S93";

  const email =
    patientData
      ?.personalInformation
      ?.email || "No Email";

  const formattedId = patientId
    .replace("PAT-", "")
    .split("")
    .join(" ");

  const copyId = () => {
    navigator.clipboard.writeText(
      patientId
    );

    setOpenSnackbar(true);
  };

  const handleViewProfile = () => {
    updateSection(
      "success",
      {}
    );

    navigate("/profile");
  };

  const handleDashboard = () => {
    clearPatientData();

    navigate(
      "/personal-information"
    );
  };

  return (
    <Box className="success-page">
      <Box className="logo-section">
        <img
          src={logo}
          alt="MediConnect"
          className="logo-image"
        />
      </Box>

      <Paper className="success-card">
        <TaskAltRoundedIcon className="success-icon" />

        <Typography className="success-heading">
          Account Created
          Successfully!
        </Typography>

        <Typography className="success-description">
          Your profile account
          has been created
          successfully. You can
          now access your
          healthcare dashboard
          and manage your
          records securely.
        </Typography>

        <Box className="id-section">
          <Typography className="id-label">
            Unique ID
          </Typography>

          <Box className="id-box">
            <Typography className="prefix">
              PAT
            </Typography>

            <Typography className="id-value">
              {formattedId}
            </Typography>

            <IconButton
              onClick={copyId}
            >
              <ContentCopyIcon />
            </IconButton>
          </Box>

          <Typography className="id-message">
            Your unique ID has
            also been sent to
          </Typography>

          <Typography className="email-text">
            {email}
          </Typography>
        </Box>

        <Box className="note-box">
          <Typography className="note-title">
            Note
          </Typography>

          <Typography className="note-text">
            Use this ID or your
            registered phone
            number to securely
            access your
            healthcare
            workspace.
          </Typography>
        </Box>

        <Box className="button-group">
          <Button
            variant="outlined"
            className="view-btn"
            onClick={
              handleViewProfile
            }
          >
            View Profile
          </Button>

          <Button
            variant="contained"
            className="dashboard-btn"
            onClick={
              handleDashboard
            }
          >
            Go To Dashboard
          </Button>
        </Box>
      </Paper>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() =>
          setOpenSnackbar(false)
        }
      >
        <Alert
          severity="success"
          variant="filled"
        >
          Patient ID copied
          successfully
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PatientSuccess;