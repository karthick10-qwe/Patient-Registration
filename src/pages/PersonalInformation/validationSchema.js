import * as Yup from "yup";

const validationSchema = Yup.object({
  fullName: Yup.string()
    .required(
      "Please enter your full name!"
    ),

  dateOfBirth: Yup.string()
    .required(
      "Please select your date of birth!"
    ),

  gender: Yup.string()
    .required(
      "Please select your gender!"
    ),

  bloodGroup: Yup.string()
    .required(
      "Please select your blood group!"
    ),

  state: Yup.string()
    .required(
      "Please select your state!"
    ),

  city: Yup.string()
    .required(
      "Please select your current city!"
    ),

  email: Yup.string()
    .email(
      "Enter a valid email address!"
    ),
});

export default validationSchema;