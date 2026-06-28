import * as Yup from "yup";

const validationSchema = Yup.object({
  patientId: Yup.string().required(
    "Patient ID is required"
  ),

  password: Yup.string()
    .required("Password is required")
    .min(
      8,
      "At least 8 characters"
    )
    .matches(
      /[a-z]/,
      "At least one small letter"
    )
    .matches(
      /[A-Z]/,
      "At least one capital letter"
    )
    .matches(
      /[0-9!@#$%^&*]/,
      "At least one number or symbol"
    ),

  confirmPassword:
    Yup.string()
      .required(
        "Confirm Password is required"
      )
      .oneOf(
        [Yup.ref("password")],
        "Passwords must match"
      ),
});

export default validationSchema;