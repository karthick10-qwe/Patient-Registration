import { Formik } from "formik";
import {
  Paper,
  Grid,
  Box,
  Typography,
  Button,
  TextField,
} from "@mui/material";

import RefreshIcon from "@mui/icons-material/Refresh";

import { useNavigate } from "react-router-dom";

import { usePatient } from "../../context/PatientContext";

import validationSchema from "./validationSchema";

import "./ReviewComplete.scss";

const generatePatientId = () => {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZ123456789";

  let id = "PAT-";

  for (let i = 0; i < 6; i++) {
    id +=
      chars[
        Math.floor(
          Math.random() *
            chars.length
        )
      ];
  }

  return id;
};

const ReviewComplete = () => {
  const navigate = useNavigate();

  const { updateSection } =
    usePatient();

  const initialValues = {
    patientId:
      generatePatientId(),
    password: "",
    confirmPassword: "",
  };

  const handleSubmit = (
    values
  ) => {
    updateSection(
      "reviewComplete",
      values
    );

    navigate("/success");
  };

  return (
    <Paper className="review-card">
      <Formik
        initialValues={
          initialValues
        }
        validationSchema={
          validationSchema
        }
        onSubmit={
          handleSubmit
        }
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
        }) => (
          <form
            onSubmit={
              handleSubmit
            }
          >
            <Grid
              container
              spacing={3}
            >
              <Grid size={12}>
                <Typography
                  variant="h6"
                >
                  Create Your
                  Unique Patient ID
                </Typography>
              </Grid>

              <Grid size={8}>
                <TextField
                  fullWidth
                  label="Patient ID"
                  name="patientId"
                  value={
                    values.patientId
                  }
                  onChange={
                    handleChange
                  }
                  onBlur={
                    handleBlur
                  }
                  error={
                    touched.patientId &&
                    Boolean(
                      errors.patientId
                    )
                  }
                  helperText={
                    touched.patientId &&
                    errors.patientId
                  }
                />
              </Grid>

              <Grid size={4}>
                <Button
                  fullWidth
                  startIcon={
                    <RefreshIcon />
                  }
                  onClick={() =>
                    setFieldValue(
                      "patientId",
                      generatePatientId()
                    )
                  }
                >
                  Refresh
                </Button>
              </Grid>

              <Grid size={12}>
                <Typography
                  variant="h6"
                >
                  Create a Strong
                  Password
                </Typography>
              </Grid>

              <Grid size={6}>
                <TextField
                  fullWidth
                  type="password"
                  label="Create Password"
                  name="password"
                  value={
                    values.password
                  }
                  onChange={
                    handleChange
                  }
                  onBlur={
                    handleBlur
                  }
                  error={
                    touched.password &&
                    Boolean(
                      errors.password
                    )
                  }
                  helperText={
                    touched.password &&
                    errors.password
                  }
                />
              </Grid>

              <Grid size={6}>
                <TextField
                  fullWidth
                  type="password"
                  label="Confirm Password"
                  name="confirmPassword"
                  value={
                    values.confirmPassword
                  }
                  onChange={
                    handleChange
                  }
                  onBlur={
                    handleBlur
                  }
                  error={
                    touched.confirmPassword &&
                    Boolean(
                      errors.confirmPassword
                    )
                  }
                  helperText={
                    touched.confirmPassword &&
                    errors.confirmPassword
                  }
                />
              </Grid>

              <Grid size={12}>
                <Box className="button-container">
                  <Button
                    variant="outlined"
                    onClick={() =>
                      navigate(
                        "/health-records"
                      )
                    }
                  >
                    Go Back
                  </Button>

                  <Button
                    variant="contained"
                    type="submit"
                  >
                    Create Profile
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        )}
      </Formik>
    </Paper>
  );
};

export default ReviewComplete;