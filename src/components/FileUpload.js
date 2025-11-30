import React from "react";
import { Button, Stack, Typography } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";

const FileUpload = ({ onFileSelected }) => {
  return (
    <Stack spacing={2}>
      <Typography variant="h6">Upload Excel File</Typography>

      <Button
        variant="contained"
        component="label"
        startIcon={<UploadFileIcon />}
      >
        Select Excel File
        <input
          type="file"
          accept=".xlsx"
          hidden
          onChange={(e) => onFileSelected(e.target.files[0])}
        />
      </Button>
    </Stack>
  );
};

export default FileUpload;
