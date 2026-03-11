/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable import/order */
import CancelIcon from "@mui/icons-material/Cancel";

import {
  Box,
  CircularProgress,
  Divider,
  FormHelperText,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import Button from "@mui/material/Button";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

import TextField from "components/Atoms/TextField/TextField";
import Slider from "components/Layouts/PopupModals/Slider";
import { storage } from "fireBaseConfig/fireBaseConfig";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import useAddBookForm, {
  IAddBooks,
} from "pages/Admin/Dashboard/hooks/addBooksForm";
import { useEffect, useState } from "react";
import palette from "theme/palette";
import { v4 } from "uuid";
import { useApiActions } from "../query/useApiActions";

const initValues: IAddBooks = {
  title: "",
  description: "",
  imageUrl: "",
};

interface IAddBook {
  open: boolean;
  handleClose: () => void;
  data?: any;
  refetch?: any;
}

function AddBooks(props: IAddBook) {
  const { open, handleClose, data, refetch } = props;
  const { tryAddBooks, tryEditBooks } = useApiActions();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (values: IAddBooks) => {
    if (data) {
      await tryEditBooks(data?.id, values);
      handleClose();
      refetch();
    } else {
      await tryAddBooks(values);
      resetForm();
      handleClose();
      refetch();
    }
  };

  const handleCancel = () => {
    resetForm();
    handleClose();
  };

  const formik = useAddBookForm(onSubmit, initValues);
  const {
    values,
    touched,
    errors,
    isValid,
    dirty,
    resetForm,
    setFieldValue,
    isSubmitting,
    handleBlur,
    handleSubmit,
    handleChange,
  } = formik;

  useEffect(() => {
    if (open && data) {
      setFieldValue("id", data?.id);
      setFieldValue("title", data?.title);
      setFieldValue("description", data?.description);
      setFieldValue("imageUrl", data?.imageUrl);
    }
  }, [open, data]);

  const uploadImage = (e: any) => {
    // upload image
    setLoading(true);
    const imgRef = ref(storage, `bookImages/${v4()}`);
    uploadBytes(imgRef, e.target.files[0])
      .then((data) => {
        getDownloadURL(data.ref).then((val: any) => {
          setFieldValue("imageUrl", val);
          setLoading(false);
        });
      })
      .catch((error) => {
        console.error("Error uploading file:", error);
        setLoading(false);
      });
  };

  const removeImage = (e: any) => {
    // Check if there is an image to delete
    setLoading(true);
    if (values.imageUrl) {
      const confirmed = window.confirm("Do you want to remove the image?");

      if (confirmed) {
        const oldImageRef = ref(storage, values.imageUrl);
        deleteObject(oldImageRef)
          .then(() => {
            setFieldValue("imageUrl", "");
            setLoading(false);
          })
          .catch((error) => {
            console.error("Error deleting old image:", error);
          })
          .finally(() => {
            setLoading(false);
          });
      }
    } else {
      console.error("Error uploading file:");
    }
  };

  return (
    <Slider open={open} size="xs">
      <DialogTitle id="alert-dialog-title">
        {data ? "Edit Books" : "Add Books"}
      </DialogTitle>
      <Divider />
      <DialogContent>
        <Box sx={{ color: palette.text.secondary }}>
          {loading ? (
            <Box display="flex" justifyContent="center">
              <CircularProgress size={20} />
            </Box>
          ) : (
            <>
              {!values.imageUrl && (
                <Stack>
                  <label htmlFor="files">
                    <Box
                      sx={{
                        display: "inline-block",
                        padding: "5px 15px",
                        backgroundColor: "#5048E5",
                        borderRadius: "3px",
                        marginBottom: "4px",
                        color: "#fff",
                        textAlign: "center",
                        cursor: "pointer",
                        "&: hover": {
                          backgroundColor: "#3832A0",
                        },
                      }}
                    >
                      <Typography color="#fff">Select File</Typography>
                    </Box>
                  </label>
                  <input
                    hidden
                    multiple
                    accept="image/*"
                    id="files"
                    type="file"
                    // onChange={(e) => imageUploadI(e)}
                    onChange={(e) => uploadImage(e)}
                  />
                  {!!touched.imageUrl && !!errors.imageUrl && (
                    <FormHelperText
                      id="my-helper-text"
                      sx={{
                        color: palette.error.dark,
                        marginLeft: "1px",
                      }}
                    >
                      {errors.imageUrl || ""}
                    </FormHelperText>
                  )}
                </Stack>
              )}
            </>
          )}

          <Box>
            {values.imageUrl && (
              <>
                <Box sx={{ paddingY: 3, position: "relative" }}>
                  <img
                    alt="Uploaded"
                    src={values.imageUrl}
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: 5,
                    }}
                  />
                  <IconButton
                    style={{
                      color: "red",
                      position: "absolute",
                      cursor: "pointer",
                      right: "-8px",
                      top: "15px",
                    }}
                    // onClick={(e) => imageUploadI(e)}
                    onClick={(e) => removeImage(e)}
                  >
                    <CancelIcon />
                  </IconButton>
                </Box>
              </>
            )}
          </Box>

          <TextField
            error={!!touched.title && !!errors.title}
            helperText={(touched.title && errors && errors.title) || ""}
            label="Title"
            placeholder="Title"
            value={values.title}
            onBlur={handleBlur("title")}
            onChange={handleChange("title")}
          />
          <TextField
            multiline
            error={!!touched.description && !!errors.description}
            helperText={
              (touched.description && errors && errors.description) || ""
            }
            label="Description"
            placeholder="Description"
            rows={20}
            value={values.description}
            onBlur={handleBlur("description")}
            onChange={handleChange("description")}
          />
        </Box>

        <Divider />
        <Box
          sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 2 }}
        >
          <Button color="error" variant="contained" onClick={handleCancel}>
            Cancel
          </Button>
          <Button autoFocus variant="contained" onClick={() => handleSubmit()}>
            {isSubmitting ? (
              <CircularProgress color="warning" size={12} />
            ) : data ? (
              "Edit"
            ) : (
              "Add"
            )}
          </Button>
        </Box>
      </DialogContent>
    </Slider>
  );
}

export default AddBooks;
