import * as Yup from "yup";

const validationSchema = Yup.object({
  height: Yup.number()
    .min(
      50,
      "Height should be between 50 cm and 250 cm."
    )
    .max(
      250,
      "Height should be between 50 cm and 250 cm."
    )
    .required(
      "Please enter your height."
    ),

  weight: Yup.number()
    .min(
      2,
      "Weight should be between 2 kg and 500 kg."
    )
    .max(
      500,
      "Weight should be between 2 kg and 500 kg."
    )
    .required(
      "Please enter your weight."
    ),

  bloodPressure: Yup.string()
    .matches(
      /^\d{2,3}\/\d{2,3}$/,
      "Enter blood pressure in the format: 120/80 mmHg."
    )
    .required(
      "Please enter blood pressure value."
    ),

  bloodSugar: Yup.number()
    .min(
      0,
      "Blood sugar cannot be negative."
    )
    .required(
      "Please enter blood sugar level."
    ),

  activityLevel: Yup.string().required(
    "Please select your activity level."
  ),

  dietaryPreference:
    Yup.string().required(
      "Please select a valid dietary preference."
    ),

  smokingStatus: Yup.string().required(
    "Please select a valid smoking status."
  ),

  alcoholConsumption:
    Yup.string().required(
      "Please select a valid alcohol consumption preference."
    ),

  emergencyRelationship:
    Yup.string().required(
      "Please select your relationship with the emergency contact."
    ),

  emergencyContactNumber:
    Yup.string()
      .matches(
        /^[0-9]{10}$/,
        "Enter a valid mobile number."
      )
      .required(
        "Emergency contact number is required."
      ),
});

export default validationSchema;