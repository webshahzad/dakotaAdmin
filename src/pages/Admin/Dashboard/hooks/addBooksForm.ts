/* eslint-disable import/order */
/**
 * @format
 */

import ErrorMessages from "constants/errorMessages";
import { FormikHelpers, useFormik } from "formik";
import * as Yup from "yup";

export interface IAddBooks {
  title: string;
  description: string;
  imageUrl: string;
}

const defaultValues: IAddBooks = {
  title: "",
  description: "",
  imageUrl: "",
};

const schema = Yup.object().shape({
  title: Yup.string().required(ErrorMessages.book.title),
  description: Yup.string().required(ErrorMessages.book.description),
  // imageUrl: Yup.string().required(ErrorMessages.book.image),
});

const useAddBookForm = (
  onSubmit: (
    values: IAddBooks,
    formikHelpers: FormikHelpers<IAddBooks>,
  ) => void | Promise<unknown>,
  initialValues: IAddBooks = defaultValues,
) => {
  return useFormik<IAddBooks>({
    initialValues,
    enableReinitialize: true,
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    validateOnMount: true,
    onSubmit,
  });
};

export default useAddBookForm;
