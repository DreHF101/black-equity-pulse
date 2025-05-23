
import EnrollmentFormContainer, { EnrollmentFormContainerProps } from "./enrollment/EnrollmentFormContainer";

export type EnrollmentFormProps = EnrollmentFormContainerProps;

const EnrollmentForm = (props: EnrollmentFormProps) => {
  return <EnrollmentFormContainer {...props} />;
};

export default EnrollmentForm;
