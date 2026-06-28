import { Formik } from "formik";
import { Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { usePatient } from "../../context/PatientContext";

import validationSchema from "./validationSchema";
import AdditionalInformationForm from "./AdditionalInformationForm";

import "./AdditionalInformation.scss";

const AdditionalInformation = () => {
  const navigate = useNavigate();

  const { updateSection } = usePatient();

  const initialValues = {
    height: "",
    weight: "",
    bloodPressure: "",
    bloodSugar: "",
    activityLevel: "",
    dietaryPreference: "",
    smokingStatus: "",
    alcoholConsumption: "",
    emergencyRelationship: "",
    emergencyContactNumber: "",
  };

  const handleSubmit = (values) => {
    updateSection(
      "additionalInformation",
      values
    );

    navigate("/medical-history");
  };

  return (
    <Paper className="additional-information-card">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {(formikProps) => (
          <AdditionalInformationForm
            {...formikProps}
          />
        )}
      </Formik>
    </Paper>
  );
};

export default AdditionalInformation;