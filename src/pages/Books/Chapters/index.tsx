/* eslint-disable import/order */
/* eslint-disable prettier/prettier */
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import {
  Box,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import { tableCellClasses } from "@mui/material/TableCell";
import { styled } from "@mui/material/styles";
import DashboardLayout from "components/DashboardLayout";
import { useState } from "react";
import PerfectScrollbar from "react-perfect-scrollbar";
// import AddBooks from "./AddBooks";
// import { useApiActions } from "./query/useApiActions";
// import { useFetchAllBook } from "./query/useFetchBooks";

function Chapters() {
  // const {
  //   data: getAllBook,
  //   isLoading,
  //   refetch: refetchAllBooks,
  // } = useFetchAllBook();
  // const { tryDeleteBook } = useApiActions();
  const [bookId, setBookId] = useState<any>([]);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const handleClickOpenDelete = (id: number) => {
    handleCloseMenu();
    setBookId(id);
    setOpenDelete(true);
  };

  const handleCloseDelete = () => {
    setOpenDelete(false);
  };
  // const bookData = getAllBook?.docs?.map((item: any) => ({
  //   ...item.data(),
  //   id: item.id,
  // }));
  const handleAddBook = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const deleteHandler = async (id: any) => {
    // await tryDeleteBook(id);
    // refetchAllBooks();
    // setOpenDelete(false);
  };

  const editBooks = (id: any) => {
    handleCloseMenu();
    setBookId(id);
    handleAddBook();
  };

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openMenu = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));

  return (
    <DashboardLayout>
      <Box padding={4}>
        <Card>
          <PerfectScrollbar>
            <Box sx={{ minWidth: 1050, overflow: "scroll" }}>
              <Table
                sx={{
                  minWidth: 1050,
                }}
              >
                <TableHead>
                  <TableRow>
                    <StyledTableCell sx={{ minWidth: 200, fontWeight: "bold" }}>
                      Title
                    </StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 600, fontWeight: "bold" }}>
                      Description
                    </StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 200, fontWeight: "bold" }}>
                      Image
                    </StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 100, fontWeight: "bold" }}>
                      Action
                    </StyledTableCell>
                  </TableRow>
                </TableHead>
                {/* {isLoading ? (
              <Box
                sx={{
                  minWidth: 700,
                  justifyContent: "center",
                  display: "flex",
                  padding: 20,
                }}
              >
                <CircularProgress color="info" size={20} />
              </Box>
            ) : ( */}
                <TableBody>
                  {/* {
                bookData?.length === 0 ? (
                  <TableMessage colspan={5} message="No content Available" />
                ) : (
                  bookData?.map((item: any) => {
                    return ( */}
                  <TableRow sx={{ padding: "10px" }}>
                    <TableCell sx={{ minWidth: 200, verticalAlign: "top" }}>
                      item.title
                    </TableCell>
                    <TableCell
                      sx={{
                        minWidth: 600,
                        textAlign: "justify",
                        verticalAlign: "top",
                      }}
                    >
                      <Stack>
                        {/* {textEllipsis(item.description, 1000) || "-"} */}
                        description
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ minWidth: 200, verticalAlign: "top" }}>
                      {/* {item.imageUrl ? (
                            <img
                              height="auto"
                              src={item.imageUrl}
                              style={{ borderRadius: "5px" }}
                              width={300}
                            />
                          ) : (
                            "no image found"
                          )} */}
                      image
                    </TableCell>
                    <TableCell sx={{ minWidth: 100, verticalAlign: "top" }}>
                      <Stack direction="row" spacing={2}>
                        <Button
                          color="error"
                          startIcon={<DeleteIcon />}
                          variant="outlined"
                          // onClick={() => handleClickOpenDelete(item.id)}
                        >
                          Delete
                        </Button>

                        <Button
                          color="success"
                          endIcon={<EditIcon />}
                          variant="contained"
                          // onClick={() => editBooks(item)}
                        >
                          Edit
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                  {/* );
                  })
                )} */}
                </TableBody>
                {/* )} */}
              </Table>
            </Box>
          </PerfectScrollbar>
          {/* <AddBooks
        data={bookId}
        handleClose={handleClose}
        open={open}
        refetch={refetchAllBooks}
      /> */}
          <Dialog open={openDelete} onClose={handleCloseDelete}>
            <DialogTitle>Confirm</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Are you sure you want to delete this record
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button
                autoFocus
                variant="outlined"
                // onClick={handleCloseDelete}
              >
                No
              </Button>
              <Button
                autoFocus
                variant="contained"
                // onClick={() => deleteHandler(bookId)}
              >
                Yes
              </Button>
            </DialogActions>
          </Dialog>
        </Card>
      </Box>
    </DashboardLayout>
  );
}

export default Chapters;
