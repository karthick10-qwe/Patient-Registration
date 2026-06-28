import * as Yup from "yup";

const validationSchema = Yup.object({
  documents: Yup.array(),
});

export default validationSchema;