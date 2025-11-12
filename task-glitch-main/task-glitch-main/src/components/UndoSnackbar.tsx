import { useEffect, useRef } from "react";
import { Snackbar, Button } from "@mui/material";

interface UndoSnackbarProps {
  open: boolean;
  onUndo: () => void;
  onClose: () => void;
  clearLastDeleted: () => void;
}

export default function UndoSnackbar({
  open,
  onUndo,
  onClose,
  clearLastDeleted,
}: UndoSnackbarProps) {
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (open) {
      // Auto-close after 4 seconds
      timerRef.current = window.setTimeout(() => {
        handleClose();
      }, 4000);
    }

    // Cleanup timeout on unmount or re-render
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [open]);

  const handleClose = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    clearLastDeleted(); // ✅ Clears last deleted task when snackbar closes
    onClose(); // ✅ Closes snackbar
  };

  const handleUndo = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    onUndo(); // ✅ Restores the last deleted task
    clearLastDeleted(); // ✅ Clears reference to prevent stale undo
    onClose(); // ✅ Closes snackbar after undo
  };

  return (
    <Snackbar
      open={open}
      onClose={handleClose}
      message="Task deleted"
      action={
        <Button color="secondary" size="small" onClick={handleUndo}>
          UNDO
        </Button>
      }
    />
  );
}
