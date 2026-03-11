import { Box } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import * as React from "react";
import { Transition } from "./Transition";

interface ISlider {
  open: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  size?: "xs" | "lg" | "sm";
  noHeight?: boolean;
}

function Slider(props: ISlider) {
  const { open, children, onClose, size, noHeight } = props;

  return (
    <Box
      sx={{
        backgroundColor: "#F6F7FB",
      }}
    >
      <Dialog
        fullWidth
        keepMounted
        aria-describedby="alert-dialog-slide-description"
        maxWidth={size || "lg"}
        open={open}
        PaperProps={{
          sx: {
            margin: 0,
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
            height: noHeight ? null : "100vh",
            backgroundColor: "#F6F7FB",
          },
        }}
        sx={{
          "& .MuiDialog-container.MuiDialog-scrollPaper": {
            justifyContent: "flex-end",
            ...(noHeight && { alignItems: "flex-start" }),
            height: noHeight ? null : "auto",
          },
        }}
        TransitionComponent={Transition}
        // onClose={onClose}
      >
        {children}
      </Dialog>
    </Box>
  );
}

export default Slider;
