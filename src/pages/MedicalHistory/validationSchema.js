import * as Yup from "yup";

const validationSchema =
  Yup.object({
    allergies: Yup.array(),

    currentMedications:
      Yup.string(),

    existingConditions:
      Yup.array(),

    previousSurgeries:
      Yup.string(),
  });

export default validationSchema;