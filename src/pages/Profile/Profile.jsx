import {
  Paper,
  Typography,
  Grid,
  Divider,
  Button,
  Box,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { usePatient } from "../../context/PatientContext";

import "./Profile.scss";

const Profile = () => {
  const navigate = useNavigate();

  const { patientData } = usePatient();

  const personal =
    patientData?.personalInformation ||
    {};

  const additional =
    patientData?.additionalInformation ||
    {};

  const medical =
    patientData?.medicalHistory || {};

  const insurance =
    patientData?.insuranceInformation ||
    {};

  const review =
    patientData?.reviewComplete || {};

  const records =
    patientData?.healthRecords || {};

  return (
    <Paper className="profile-card">
      <Typography
        variant="h4"
        className="profile-title"
      >
        Patient Profile
      </Typography>

      <Divider />

      {/* Personal Information */}

      <Typography
        variant="h6"
        className="section-title"
      >
        Personal Information
      </Typography>

      <Grid container spacing={2}>
        <Grid size={6}>
          <strong>Full Name:</strong>{" "}
          {personal.fullName || "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>Date Of Birth:</strong>{" "}
          {personal.dateOfBirth ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>Phone Number:</strong>{" "}
          {personal.phoneNumber ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>Email:</strong>{" "}
          {personal.email || "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>Gender:</strong>{" "}
          {personal.gender || "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>Blood Group:</strong>{" "}
          {personal.bloodGroup ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>State:</strong>{" "}
          {personal.state || "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>City:</strong>{" "}
          {personal.city || "N/A"}
        </Grid>
      </Grid>

      <Divider className="section-divider" />

      {/* Additional Information */}

      <Typography
        variant="h6"
        className="section-title"
      >
        Additional Information
      </Typography>

      <Grid container spacing={2}>
        <Grid size={6}>
          <strong>Height:</strong>{" "}
          {additional.height || "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>Weight:</strong>{" "}
          {additional.weight || "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>
            Blood Pressure:
          </strong>{" "}
          {additional.bloodPressure ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>Blood Sugar:</strong>{" "}
          {additional.bloodSugar ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>
            Activity Level:
          </strong>{" "}
          {additional.activityLevel ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>
            Dietary Preference:
          </strong>{" "}
          {additional.dietaryPreference ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>
            Smoking Status:
          </strong>{" "}
          {additional.smokingStatus ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>
            Alcohol Consumption:
          </strong>{" "}
          {additional.alcoholConsumption ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>
            Emergency Contact
            Relationship:
          </strong>{" "}
          {additional.emergencyRelationship ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>
            Emergency Contact
            Number:
          </strong>{" "}
          {additional.emergencyContactNumber ||
            "N/A"}
        </Grid>
      </Grid>

      <Divider className="section-divider" />

      {/* Medical History */}

      <Typography
        variant="h6"
        className="section-title"
      >
        Medical History
      </Typography>

      <Box className="section-content">
        <Typography>
          <strong>Allergies:</strong>{" "}
          {medical
            .selectedAllergies?.length
            ? medical.selectedAllergies.join(
                ", "
              )
            : "N/A"}
        </Typography>

        <Typography>
          <strong>
            Allergy Description:
          </strong>{" "}
          {medical.allergyDescription ||
            "N/A"}
        </Typography>

        <Typography>
          <strong>
            Medical Conditions:
          </strong>{" "}
          {medical
            .selectedConditions?.length
            ? medical.selectedConditions.join(
                ", "
              )
            : "N/A"}
        </Typography>

        <Typography>
          <strong>
            Condition Description:
          </strong>{" "}
          {medical.conditionDescription ||
            "N/A"}
        </Typography>

        <Typography>
          <strong>
            Current Medications:
          </strong>{" "}
          {medical.currentMedications ||
            "N/A"}
        </Typography>

        <Typography>
          <strong>
            Previous Surgeries:
          </strong>{" "}
          {medical.previousSurgeries ||
            "N/A"}
        </Typography>
      </Box>

      <Divider className="section-divider" />

      {/* Insurance Information */}

      <Typography
        variant="h6"
        className="section-title"
      >
        Insurance Information
      </Typography>

      <Grid container spacing={2}>
        <Grid size={6}>
          <strong>
            Insurance Provider:
          </strong>{" "}
          {insurance.insuranceProvider ||
            "N/A"}
        </Grid>

        <Grid size={6}>
          <strong>
            Policy Number:
          </strong>{" "}
          {insurance.policyNumber ||
            "N/A"}
        </Grid>

        <Grid size={12}>
          <strong>
            Uploaded Insurance
            Cards:
          </strong>{" "}
          {insurance.insuranceCards
            ?.length || 0}
        </Grid>
      </Grid>

      <Divider className="section-divider" />

      {/* Health Records */}

      <Typography
        variant="h6"
        className="section-title"
      >
        Health Records
      </Typography>

      <Typography>
        <strong>
          Uploaded Files:
        </strong>{" "}
        {records.files?.length || 0}
      </Typography>

      {records.files?.length > 0 && (
        <Box className="files-list">
          {records.files.map(
            (file) => (
              <Typography
                key={file.id}
              >
                • {file.name}
              </Typography>
            )
          )}
        </Box>
      )}

      <Divider className="section-divider" />

      {/* Account Information */}

      <Typography
        variant="h6"
        className="section-title"
      >
        Account Information
      </Typography>

      <Typography>
        <strong>Patient ID:</strong>{" "}
        {review.patientId || "N/A"}
      </Typography>

      <Box className="button-container">
        <Button
          variant="contained"
          onClick={() =>
            navigate("/success")
          }
        >
          Back
        </Button>
      </Box>
    </Paper>
  );
};

export default Profile;