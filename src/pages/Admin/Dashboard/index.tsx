/* eslint-disable import/order */
import { Box, Button } from "@mui/material";
import DashboardLayout from "components/DashboardLayout";
import Books from "pages/Books";
import AddBooks from "pages/Books/AddBooks";
import { useState } from "react";

function Dashboard() {
  const [open, setOpen] = useState(false);

  const handleAddBook = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <DashboardLayout>
      <Box padding={4}>
        <Box paddingBottom={2}>
          <Button variant="contained" onClick={handleAddBook}>
            Add Books
          </Button>
        </Box>
        <Box>
          <AddBooks handleClose={handleClose} open={open} />
          <Books />
        </Box>
      </Box>
    </DashboardLayout>
  );
}

export default Dashboard;
