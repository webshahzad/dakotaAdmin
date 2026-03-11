/* eslint-disable import/order */
/* eslint-disable prettier/prettier */
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import DeleteIcon from "@mui/icons-material/Delete";
import Diversity3Icon from "@mui/icons-material/Diversity3";
import EditIcon from "@mui/icons-material/Edit";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Box,
  Card,
  CircularProgress,
  IconButton,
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
import Menu, { MenuProps } from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import { tableCellClasses } from "@mui/material/TableCell";
import { alpha, styled } from "@mui/material/styles";
import TableMessage from "components/table-message";
import AppRoutes from "navigation/appRoutes";
import { useState } from "react";
import PerfectScrollbar from "react-perfect-scrollbar";
import { useNavigate } from "react-router-dom";
import { textEllipsis } from "utils";
import AddBooks from "./AddBooks";
import { useApiActions } from "./query/useApiActions";
import { useFetchAllBook } from "./query/useFetchBooks";

function Books() {
  const {
    data: getAllBook,
    isLoading,
    refetch: refetchAllBooks,
  } = useFetchAllBook();
  const { tryDeleteBook } = useApiActions();
  const navigate = useNavigate();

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
  const bookData = getAllBook?.docs?.map((item: any) => ({
    ...item.data(),
    id: item.id,
  }));
  const handleAddBook = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const deleteHandler = async (id: any) => {
    await tryDeleteBook(id);
    refetchAllBooks();
    setOpenDelete(false);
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

  const StyledMenu = styled((props: MenuProps) => (
    <Menu
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
      elevation={0}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      {...props}
    />
  ))(({ theme }) => ({
    "& .MuiPaper-root": {
      borderRadius: 6,
      marginTop: theme.spacing(1),
      minWidth: 180,
      color:
        theme.palette.mode === "light"
          ? "rgb(55, 65, 81)"
          : theme.palette.grey[300],
      boxShadow:
        "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
      "& .MuiMenu-list": {
        padding: "4px 0",
      },
      "& .MuiMenuItem-root": {
        "& .MuiSvgIcon-root": {
          fontSize: 18,
          color: theme.palette.text.secondary,
          marginRight: theme.spacing(1.5),
        },
        "&:active": {
          backgroundColor: alpha(
            theme.palette.primary.main,
            theme.palette.action.selectedOpacity,
          ),
        },
      },
    },
  }));

  const handleChapters = () => navigate(AppRoutes.CHAPTER);

  return (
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
            {isLoading ? (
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
            ) : (
              <TableBody>
                {bookData?.length === 0 ? (
                  <TableMessage colspan={5} message="No content Available" />
                ) : (
                  bookData?.map((item: any) => {
                    return (
                      <TableRow sx={{ padding: "10px" }}>
                        <TableCell sx={{ minWidth: 200, verticalAlign: "top" }}>
                          {item.title || ""}
                        </TableCell>
                        <TableCell
                          sx={{
                            minWidth: 600,
                            textAlign: "justify",
                            verticalAlign: "top",
                          }}
                        >
                          <Stack>
                            {textEllipsis(item.description, 1000) || "-"}
                          </Stack>
                        </TableCell>
                        <TableCell sx={{ minWidth: 200, verticalAlign: "top" }}>
                          {item.imageUrl ? (
                            <img
                              height="auto"
                              src={item.imageUrl}
                              style={{ borderRadius: "5px" }}
                              width={300}
                            />
                          ) : (
                            "no image found"
                          )}
                        </TableCell>
                        <TableCell sx={{ minWidth: 100, verticalAlign: "top" }}>
                          <Stack direction="row" spacing={2}>
                            <Button
                              color="error"
                              startIcon={<DeleteIcon />}
                              variant="outlined"
                              onClick={() => handleClickOpenDelete(item.id)}
                            >
                              Delete
                            </Button>

                            <Button
                              color="success"
                              endIcon={<EditIcon />}
                              variant="contained"
                              onClick={() => editBooks(item)}
                            >
                              Edit
                            </Button>

                            <IconButton
                              aria-controls={
                                openMenu ? "demo-customized-menu" : undefined
                              }
                              aria-expanded={openMenu ? "true" : undefined}
                              onClick={handleClick}
                            >
                              <MoreVertIcon />
                            </IconButton>
                            <StyledMenu
                              anchorEl={anchorEl}
                              id="demo-customized-menu"
                              MenuListProps={{
                                "aria-labelledby": "demo-customized-button",
                              }}
                              open={openMenu}
                              onClose={handleCloseMenu}
                            >
                              <MenuItem disableRipple onClick={handleChapters}>
                                <AutoStoriesIcon />
                                Chapters
                              </MenuItem>
                              <MenuItem disableRipple onClick={handleCloseMenu}>
                                <Diversity3Icon />
                                Biography
                              </MenuItem>
                            </StyledMenu>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            )}
          </Table>
        </Box>
      </PerfectScrollbar>
      <AddBooks
        data={bookId}
        handleClose={handleClose}
        open={open}
        refetch={refetchAllBooks}
      />
      <Dialog open={openDelete} onClose={handleCloseDelete}>
        <DialogTitle>Confirm</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this record
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus variant="outlined" onClick={handleCloseDelete}>
            No
          </Button>
          <Button
            autoFocus
            variant="contained"
            onClick={() => deleteHandler(bookId)}
          >
            Yes
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
}

export default Books;
