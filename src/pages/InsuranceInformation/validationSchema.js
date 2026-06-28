import * as Yup from "yup";

const validationSchema =
  Yup.object({
    insuranceProvider:
      Yup.string(),

    policyNumber:
      Yup.string(),

    insuranceCard:
      Yup.mixed(),

    cardConfirmed:
      Yup.boolean(),
  });

export default validationSchema;