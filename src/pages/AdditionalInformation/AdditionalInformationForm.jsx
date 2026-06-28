import {
  Grid,
  TextField,
  MenuItem,
  Button,
  Typography,
  Box,
  InputAdornment,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { usePatient } from "../../context/PatientContext";

import activityLevels from "../../data/physicalActivityLevels";
import dietaryPreferences from "../../data/dietaryPreferences";
import smokingStatus from "../../data/smokingStatus";
import alcoholConsumption from "../../data/alcoholConsumption";
import relationships from "../../data/emergencyRelationships";

const AdditionalInformationForm = ({
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  handleSubmit,
  isValid,
}) => {
  const navigate = useNavigate();

  const { updateSection } = usePatient();

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* Height */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Height
          </Typography>

          <TextField
            fullWidth
            name="height"
            placeholder="180"
            value={values.height}
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.height &&
              Boolean(errors.height)
            }
            helperText={
              touched.height &&
              errors.height
            }
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <TextField
                      select
                      variant="standard"
                      name="heightUnit"
                      value={
                        values.heightUnit ||
                        "cm"
                      }
                      onChange={handleChange}
                      sx={{
                        width: 55,
                        minWidth: 55,
                      }}
                    >
                      <MenuItem value="cm">
                        cm
                      </MenuItem>

                      <MenuItem value="ft">
                        ft
                      </MenuItem>
                    </TextField>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>

        {/* Weight */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Weight
          </Typography>

          <TextField
            fullWidth
            name="weight"
            placeholder="75"
            value={values.weight}
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.weight &&
              Boolean(errors.weight)
            }
            helperText={
              touched.weight &&
              errors.weight
            }
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <TextField
                      select
                      variant="standard"
                      name="weightUnit"
                      value={
                        values.weightUnit ||
                        "kg"
                      }
                      onChange={handleChange}
                      sx={{
                        width: 55,
                        minWidth: 55,
                      }}
                    >
                      <MenuItem value="kg">
                        kg
                      </MenuItem>

                      <MenuItem value="lb">
                        lb
                      </MenuItem>
                    </TextField>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>

        {/* Blood Pressure */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Blood Pressure
          </Typography>

          <TextField
            fullWidth
            name="bloodPressure"
            placeholder="120/80"
            value={values.bloodPressure}
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.bloodPressure &&
              Boolean(
                errors.bloodPressure
              )
            }
            helperText={
              touched.bloodPressure &&
              errors.bloodPressure
            }
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    mmHg
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>

        {/* Blood Sugar */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Blood Sugar
          </Typography>

          <TextField
            fullWidth
            name="bloodSugar"
            placeholder="90"
            value={values.bloodSugar}
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.bloodSugar &&
              Boolean(errors.bloodSugar)
            }
            helperText={
              touched.bloodSugar &&
              errors.bloodSugar
            }
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    mg/dL
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>

        {/* Physical Activity */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Physical Activity Level
          </Typography>

          <TextField
            select
            fullWidth
            name="activityLevel"
            value={values.activityLevel}
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.activityLevel &&
              Boolean(
                errors.activityLevel
              )
            }
            helperText={
              touched.activityLevel &&
              errors.activityLevel
            }
          >
            {activityLevels.map((item) => (
              <MenuItem
                key={item}
                value={item}
              >
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

                {/* Dietary Preference */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Dietary Preference
          </Typography>

          <TextField
            select
            fullWidth
            name="dietaryPreference"
            value={values.dietaryPreference}
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.dietaryPreference &&
              Boolean(
                errors.dietaryPreference
              )
            }
            helperText={
              touched.dietaryPreference &&
              errors.dietaryPreference
            }
          >
            {dietaryPreferences.map(
              (item) => (
                <MenuItem
                  key={item}
                  value={item}
                >
                  {item}
                </MenuItem>
              )
            )}
          </TextField>
        </Grid>

        {/* Smoking Status */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Smoking Status
          </Typography>

          <TextField
            select
            fullWidth
            name="smokingStatus"
            value={values.smokingStatus}
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.smokingStatus &&
              Boolean(
                errors.smokingStatus
              )
            }
            helperText={
              touched.smokingStatus &&
              errors.smokingStatus
            }
          >
            {smokingStatus.map(
              (item) => (
                <MenuItem
                  key={item}
                  value={item}
                >
                  {item}
                </MenuItem>
              )
            )}
          </TextField>
        </Grid>

        {/* Alcohol Consumption */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Alcohol Consumption
          </Typography>

          <TextField
            select
            fullWidth
            name="alcoholConsumption"
            value={
              values.alcoholConsumption
            }
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.alcoholConsumption &&
              Boolean(
                errors.alcoholConsumption
              )
            }
            helperText={
              touched.alcoholConsumption &&
              errors.alcoholConsumption
            }
          >
            {alcoholConsumption.map(
              (item) => (
                <MenuItem
                  key={item}
                  value={item}
                >
                  {item}
                </MenuItem>
              )
            )}
          </TextField>
        </Grid>

        {/* Emergency Relationship */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Emergency Contact
            Relationship
          </Typography>

          <TextField
            select
            fullWidth
            name="emergencyRelationship"
            value={
              values.emergencyRelationship
            }
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.emergencyRelationship &&
              Boolean(
                errors.emergencyRelationship
              )
            }
            helperText={
              touched.emergencyRelationship &&
              errors.emergencyRelationship
            }
          >
            {relationships.map(
              (item) => (
                <MenuItem
                  key={item}
                  value={item}
                >
                  {item}
                </MenuItem>
              )
            )}
          </TextField>
        </Grid>

        {/* Emergency Contact Number */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="field-label">
            Emergency Contact Number
          </Typography>

          <TextField
            fullWidth
            name="emergencyContactNumber"
            placeholder="+91 9876543210"
            value={
              values.emergencyContactNumber
            }
            onChange={handleChange}
            onBlur={handleBlur}
            error={
              touched.emergencyContactNumber &&
              Boolean(
                errors.emergencyContactNumber
              )
            }
            helperText={
              touched.emergencyContactNumber &&
              errors.emergencyContactNumber
            }
          />
        </Grid>

        <Grid size={12}>
          <Box className="button-container">
            <Button
              variant="outlined"
              onClick={() =>
                navigate(
                  "/personal-information"
                )
              }
            >
              Go Back
            </Button>

            <Button
              className="skip-button"
              variant="contained"
              onClick={() => {
                updateSection(
                  "additionalInformation",
                  {}
                );

                navigate(
                  "/medical-history"
                );
              }}
            >
              Skip For Now
            </Button>

            <Button
              variant="contained"
              type="submit"
              disabled={!isValid}
            >
              Add Medical History
            </Button>
          </Box>
        </Grid>
      </Grid>
    </form>
  );
};

export default AdditionalInformationForm;