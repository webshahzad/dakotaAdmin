/* eslint-disable import/order */
/* eslint-disable @typescript-eslint/no-unused-vars */

/**
 * @format
 */
import useSnackBar from "components/SnackBar/useSnackBar";
import { IAddBooks } from "pages/Admin/Dashboard/hooks/addBooksForm";
import { useQueryClient } from "react-query";
import BookDataService from "services/book.services";
import { QueryKeys } from "../../../utils/QueryKeys";

const useApiActions = () => {
  const queryClient = useQueryClient();
  const snackbar = useSnackBar();
  const bookService = BookDataService();

  const tryAddBooks = async (values: IAddBooks) => {
    try {
      const url = bookService.addBooks(values);
      const response: any = await url;
      queryClient.invalidateQueries([QueryKeys.getAllBook]);
      const msg = "Book added successfully";
      snackbar?.show({
        title: msg,
        type: "success",
      });
      return response;
    } catch (err: any) {
      const msg = err.message || "Something went wrong";
      snackbar?.show({
        title: msg,
        type: "error",
      });
      return false;
    }
  };

  const tryEditBooks = async (id: any, values: IAddBooks) => {
    try {
      const url = bookService.updateBook(id, values);
      const response: any = await url;
      queryClient.invalidateQueries([QueryKeys.getAllBook]);
      const msg = "Book edited successfully";
      snackbar?.show({
        title: msg,
        type: "success",
      });
      return response;
    } catch (err: any) {
      const msg = err.message || "Something went wrong";
      snackbar?.show({
        title: msg,
        type: "error",
      });
      return false;
    }
  };

  const tryDeleteBook = async (id: any) => {
    try {
      const response: any = await bookService.deleteBook(id);
      queryClient.invalidateQueries([QueryKeys.getAllBook]);
      const msg = "Book deleted successfully";
      snackbar?.show({
        title: msg,
        type: "success",
      });
      return response;
    } catch (err: any) {
      const msg = err?.message || "Something went wrong";
      snackbar?.show({
        title: msg,
        type: "error",
      });
      return Promise.reject(err);
    }
  };

  return {
    tryAddBooks,
    tryEditBooks,
    tryDeleteBook,
  };
};

export { useApiActions };
