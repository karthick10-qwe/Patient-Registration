import { Formik } from "formik";
import {
  Grid,
  Paper,
  TextField,
  MenuItem,
  Button,
  Typography,
  Box,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { usePatient } from "../../context/PatientContext";

import validationSchema from "./validationSchema";

import genders from "../../data/genders";
import bloodGroups from "../../data/bloodGroups";
import states from "../../data/states";
import cities from "../../data/cities";

import "./PersonalInformation.scss";

const PersonalInformation = () => {
  const { updateSection } = usePatient();

  const navigate = useNavigate();

  const initialValues = {
    fullName: "",
    dateOfBirth: "",
    phoneNumber: "",
    email: "",
    gender: "",
    bloodGroup: "",
    state: "",
    city: "",
  };

  const handleSubmit = (values) => {
    updateSection(
      "personalInformation",
      values
    );

    navigate(
      "/additional-information"
    );
  };

  return (
    <Paper className="personal-information-card">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          isValid,
        }) => {
          const handleFieldChange = (
            event
          ) => {
            handleChange(event);
          };

          return (
            <form onSubmit={handleSubmit}>
              <Grid
                container
                spacing={3}
              >
                {/* Full Name */}
                <Grid
                  size={{
                    xs: 12,
                    md: 6,
                  }}
                >
                  <Typography className="field-label">
                    Full Name{" "}
                    <span>*</span>
                  </Typography>

                  <TextField
                    fullWidth
                    placeholder="Enter your full name"
                    name="fullName"
                    value={values.fullName}
                    onChange={
                      handleFieldChange
                    }
                    onBlur={
                      handleBlur
                    }
                    error={
                      touched.fullName &&
                      Boolean(
                        errors.fullName
                      )
                    }
                    helperText={
                      touched.fullName &&
                      errors.fullName
                    }
                  />
                </Grid>

                {/* Date Of Birth */}
                <Grid
                  size={{
                    xs: 12,
                    md: 6,
                  }}
                >
                  <Typography className="field-label">
                    Date of Birth{" "}
                    <span>*</span>
                  </Typography>

                  <TextField
                    fullWidth
                    type="date"
                    name="dateOfBirth"
                    value={
                      values.dateOfBirth
                    }
                    onChange={
                      handleFieldChange
                    }
                    onBlur={
                      handleBlur
                    }
                    error={
                      touched.dateOfBirth &&
                      Boolean(
                        errors.dateOfBirth
                      )
                    }
                    helperText={
                      touched.dateOfBirth &&
                      errors.dateOfBirth
                    }
                  />
                </Grid>

                {/* Phone */}
                <Grid
                  size={{
                    xs: 12,
                    md: 6,
                  }}
                >
                  <Typography className="field-label">
                    Phone Number
                  </Typography>

                  <TextField
                    fullWidth
                    name="phoneNumber"
                    value={
                      values.phoneNumber
                    }
                    onChange={
                      handleFieldChange
                    }
                    onBlur={
                      handleBlur
                    }
                  />
                </Grid>

                {/* Email */}
                <Grid
                  size={{
                    xs: 12,
                    md: 6,
                  }}
                >
                  <Typography className="field-label">
                    Email Address
                  </Typography>

                  <TextField
                    fullWidth
                    placeholder="Enter your email (optional)"
                    name="email"
                    value={
                      values.email
                    }
                    onChange={
                      handleFieldChange
                    }
                    onBlur={
                      handleBlur
                    }
                    error={
                      touched.email &&
                      Boolean(
                        errors.email
                      )
                    }
                    helperText={
                      touched.email &&
                      errors.email
                    }
                  />
                </Grid>

                {/* Gender */}
                <Grid
                  size={{
                    xs: 12,
                    md: 6,
                  }}
                >
                  <Typography className="field-label">
                    Gender{" "}
                    <span>*</span>
                  </Typography>

                  <TextField
                    select
                    fullWidth
                    name="gender"
                    value={
                      values.gender
                    }
                    onChange={
                      handleFieldChange
                    }
                    onBlur={
                      handleBlur
                    }
                    error={
                      touched.gender &&
                      Boolean(
                        errors.gender
                      )
                    }
                    helperText={
                      touched.gender &&
                      errors.gender
                    }
                  >
                    {genders.map(
                      (gender) => (
                        <MenuItem
                          key={
                            gender
                          }
                          value={
                            gender
                          }
                        >
                          {gender}
                        </MenuItem>
                      )
                    )}
                  </TextField>
                </Grid>

                {/* Blood Group */}
                <Grid
                  size={{
                    xs: 12,
                    md: 6,
                  }}
                >
                  <Typography className="field-label">
                    Blood Group{" "}
                    <span>*</span>
                  </Typography>

                  <TextField
                    select
                    fullWidth
                    name="bloodGroup"
                    value={
                      values.bloodGroup
                    }
                    onChange={
                      handleFieldChange
                    }
                    onBlur={
                      handleBlur
                    }
                    error={
                      touched.bloodGroup &&
                      Boolean(
                        errors.bloodGroup
                      )
                    }
                    helperText={
                      touched.bloodGroup &&
                      errors.bloodGroup
                    }
                  >
                    {bloodGroups.map(
                      (group) => (
                        <MenuItem
                          key={group}
                          value={group}
                        >
                          {group}
                        </MenuItem>
                      )
                    )}
                  </TextField>
                </Grid>

                {/* State */}
                <Grid
                  size={{
                    xs: 12,
                    md: 6,
                  }}
                >
                  <Typography className="field-label">
                    State{" "}
                    <span>*</span>
                  </Typography>

                  <TextField
                    select
                    fullWidth
                    name="state"
                    value={
                      values.state
                    }
                    onChange={
                      handleFieldChange
                    }
                    onBlur={
                      handleBlur
                    }
                    error={
                      touched.state &&
                      Boolean(
                        errors.state
                      )
                    }
                    helperText={
                      touched.state &&
                      errors.state
                    }
                  >
                    {states.map(
                      (state) => (
                        <MenuItem
                          key={state}
                          value={state}
                        >
                          {state}
                        </MenuItem>
                      )
                    )}
                  </TextField>
                </Grid>

                {/* City */}
                <Grid
                  size={{
                    xs: 12,
                    md: 6,
                  }}
                >
                  <Typography className="field-label">
                    Current City{" "}
                    <span>*</span>
                  </Typography>

                  <TextField
                    select
                    fullWidth
                    name="city"
                    value={
                      values.city
                    }
                    onChange={
                      handleFieldChange
                    }
                    onBlur={
                      handleBlur
                    }
                    error={
                      touched.city &&
                      Boolean(
                        errors.city
                      )
                    }
                    helperText={
                      touched.city &&
                      errors.city
                    }
                  >
                    {cities.map(
                      (city) => (
                        <MenuItem
                          key={city}
                          value={city}
                        >
                          {city}
                        </MenuItem>
                      )
                    )}
                  </TextField>
                </Grid>

                <Grid size={12}>
                  <Typography
                    color="error"
                    fontSize={14}
                  >
                    * These fields are required!
                  </Typography>
                </Grid>

                <Grid size={12}>
                  <Box className="button-container">
                    <Button
                      variant="contained"
                      type="submit"
                      disabled={
                        !values.fullName ||
                        !values.dateOfBirth ||
                        !values.gender ||
                        !values.bloodGroup ||
                        !values.state ||
                        !values.city ||
                        !isValid
                      }
                    >
                      Add Additional Information
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </form>
          );
        }}
      </Formik>
    </Paper>
  );
};

export default PersonalInformation;

