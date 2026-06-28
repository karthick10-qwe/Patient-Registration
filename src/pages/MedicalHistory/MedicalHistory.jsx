import { Formik } from "formik";
import {
  Grid,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Chip,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { usePatient } from "../../context/PatientContext";

import allergies from "../../data/allergies";
import existingConditions from "../../data/existingConditions";

import "./MedicalHistory.scss";

const MedicalHistory = () => {
  const navigate = useNavigate();

  const { updateSection } =
    usePatient();

  const initialValues = {
    allergyDescription: "",
    selectedAllergies: [],

    currentMedications: "",

    conditionDescription: "",
    selectedConditions: [],

    previousSurgeries: "",
  };

  const handleSubmit = (values) => {
    updateSection(
      "medicalHistory",
      values
    );

    navigate(
      "/insurance-information"
    );
  };

  const toggleItem = (
    item,
    values,
    field,
    setFieldValue
  ) => {
    const exists =
      values[field].includes(item);

    if (exists) {
      setFieldValue(
        field,
        values[field].filter(
          (value) =>
            value !== item
        )
      );
    } else {
      setFieldValue(field, [
        ...values[field],
        item,
      ]);
    }
  };

  return (
    <Paper className="medical-history-card">
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
      >
        {({
          values,
          handleChange,
          handleSubmit,
          setFieldValue,
        }) => (
          <form onSubmit={handleSubmit}>
            <Grid
              container
              spacing={3}
            >
              {/* Allergies */}

              <Grid size={12}>
                <Typography className="field-label">
                  Allergies
                </Typography>

                <TextField
                  multiline
                  rows={4}
                  fullWidth
                  name="allergyDescription"
                  placeholder="Describe allergies if any"
                  value={
                    values.allergyDescription
                  }
                  onChange={
                    handleChange
                  }
                />

                <Box className="chip-container">
                  {allergies.map(
                    (allergy) => (
                      <Chip
                        key={allergy}
                        label={
                          allergy
                        }
                        clickable
                        color={
                          values.selectedAllergies.includes(
                            allergy
                          )
                            ? "primary"
                            : "default"
                        }
                        onClick={() =>
                          toggleItem(
                            allergy,
                            values,
                            "selectedAllergies",
                            setFieldValue
                          )
                        }
                      />
                    )
                  )}
                </Box>
              </Grid>

              {/* Current Medications */}

              <Grid size={12}>
                <Typography className="field-label">
                  Current Medications
                </Typography>

                <TextField
                  multiline
                  rows={4}
                  fullWidth
                  name="currentMedications"
                  placeholder="Enter current medications"
                  value={
                    values.currentMedications
                  }
                  onChange={
                    handleChange
                  }
                />

                <Typography className="character-count">
                  {
                    values.currentMedications.length
                  }
                  /500 Characters Left
                </Typography>
              </Grid>

              {/* Existing Conditions */}

              <Grid size={12}>
                <Typography className="field-label">
                  Existing Conditions
                </Typography>

                <TextField
                  multiline
                  rows={4}
                  fullWidth
                  name="conditionDescription"
                  placeholder="Describe existing conditions"
                  value={
                    values.conditionDescription
                  }
                  onChange={
                    handleChange
                  }
                />

                <Box className="chip-container">
                  {existingConditions.map(
                    (condition) => (
                      <Chip
                        key={condition}
                        label={
                          condition
                        }
                        clickable
                        color={
                          values.selectedConditions.includes(
                            condition
                          )
                            ? "primary"
                            : "default"
                        }
                        onClick={() =>
                          toggleItem(
                            condition,
                            values,
                            "selectedConditions",
                            setFieldValue
                          )
                        }
                      />
                    )
                  )}
                </Box>
              </Grid>

              {/* Previous Surgeries */}

              <Grid size={12}>
                <Typography className="field-label">
                  Previous Surgeries
                </Typography>

                <TextField
                  multiline
                  rows={4}
                  fullWidth
                  name="previousSurgeries"
                  placeholder="Enter surgery details"
                  value={
                    values.previousSurgeries
                  }
                  onChange={
                    handleChange
                  }
                />

                <Typography className="character-count">
                  {
                    values.previousSurgeries.length
                  }
                  /500 Characters Left
                </Typography>
              </Grid>

              {/* Buttons */}

              <Grid size={12}>
                <Box className="button-container">
                  <Button
  className="skip-button"
  onClick={() => {
    updateSection(
      "insuranceInformation",
      {}
    );

    navigate(
      "/health-records"
    );
  }}
>
  Skip For Now
</Button>

                  <Box className="right-buttons">
                    <Button
                      variant="outlined"
                      onClick={() =>
                        navigate(
                          "/additional-information"
                        )
                      }
                    >
                      Go Back
                    </Button>

                    <Button
                      variant="contained"
                      type="submit"
                    >
                      Add Insurance Information
                    </Button>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </form>
        )}
      </Formik>
    </Paper>
  );
};

export default MedicalHistory;