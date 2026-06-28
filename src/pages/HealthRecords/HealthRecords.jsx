import { useState } from "react";
import { Formik } from "formik";
import {
  Grid,
  Paper,
  Typography,
  Box,
  Button,
  LinearProgress,
} from "@mui/material";

import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useNavigate } from "react-router-dom";

import { usePatient } from "../../context/PatientContext";

import validationSchema from "./validationSchema";

import documentTypes from "../../data/documentTypes";

import "./HealthRecords.scss";

const HealthRecords = () => {
  const navigate = useNavigate();

  const { updateSection } =
    usePatient();

  const [files, setFiles] =
    useState([]);

  const initialValues = {
    documents: [],
  };

  const handleFileUpload = (
    event
  ) => {
    const uploadedFiles =
      Array.from(
        event.target.files
      );

    const formattedFiles =
      uploadedFiles.map(
        (file) => ({
          id:
            Date.now() +
            Math.random(),
          file,
          name: file.name,
          size: (
            file.size / 1024
          ).toFixed(1),
          preview:
            file.type.startsWith(
              "image/"
            )
              ? URL.createObjectURL(
                  file
                )
              : null,
          progress: 100,
        })
      );

    setFiles((previous) => [
      ...previous,
      ...formattedFiles,
    ]);
  };

  const removeFile = (id) => {
    setFiles((previous) =>
      previous.filter(
        (file) =>
          file.id !== id
      )
    );
  };

  const handleSubmit = () => {
    const uniqueId =
      `PID-${Math.floor(
        100000 +
          Math.random() *
            900000
      )}`;

    updateSection(
      "healthRecords",
      {
        files,
        uniqueId,
      }
    );

    navigate(
      "/review-complete"
    );
  };

  return (
    <Paper className="health-records-card">
      <Formik
        initialValues={
          initialValues
        }
        validationSchema={
          validationSchema
        }
        onSubmit={
          handleSubmit
        }
      >
        {({
          handleSubmit,
        }) => (
          <form
            onSubmit={
              handleSubmit
            }
          >
            <Grid
              container
              spacing={3}
            >
              {/* Upload Area */}

              <Grid size={12}>
                <Typography className="field-label">
                  Upload your
                  health records
                </Typography>

                <Box className="upload-box">
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.pdf"
                    hidden
                    id="health-upload"
                    onChange={
                      handleFileUpload
                    }
                  />

                  <label htmlFor="health-upload">
                    <Box className="upload-content">
                      <CloudUploadOutlinedIcon className="upload-icon" />

                      <Typography>
                        Drag and drop
                        your health
                        records here,
                        or
                      </Typography>

                      <Typography className="browse-text">
                        browse
                      </Typography>

                      <Typography className="file-info">
                        JPG, PNG or
                        PDF Max. 20MB
                      </Typography>
                    </Box>
                  </label>
                </Box>
              </Grid>

              {/* Supported Documents */}

              <Grid size={12}>
                <Typography className="field-label">
                  Supported
                  Documents
                </Typography>

                <Box className="document-types">
                  {documentTypes.map(
                    (item) => (
                      <Box
                        key={item}
                        className="document-item"
                      >
                        <DescriptionOutlinedIcon />
                        <Typography>
                          {item}
                        </Typography>
                      </Box>
                    )
                  )}
                </Box>
              </Grid>

              {/* Uploaded Files */}

              {files.length >
                0 && (
                <Grid size={12}>
                  <Box className="files-grid">
                    {files.map(
                      (file) => (
                        <Box
                          key={
                            file.id
                          }
                          className="file-card"
                        >
                          {file.preview ? (
                            <img
                              src={
                                file.preview
                              }
                              alt={
                                file.name
                              }
                              className="file-image"
                            />
                          ) : (
                            <Box className="pdf-placeholder">
                              PDF
                            </Box>
                          )}

                          <Typography className="file-name">
                            {
                              file.name
                            }
                          </Typography>

                          <Typography className="file-size">
                            {
                              file.size
                            }{" "}
                            KB
                          </Typography>

                          <LinearProgress
                            variant="determinate"
                            value={
                              file.progress
                            }
                          />

                          <Button
                            color="error"
                            size="small"
                            startIcon={
                              <DeleteOutlineOutlinedIcon />
                            }
                            onClick={() =>
                              removeFile(
                                file.id
                              )
                            }
                          >
                            Delete
                          </Button>
                        </Box>
                      )
                    )}
                  </Box>
                </Grid>
              )}

              {/* Buttons */}

              <Grid size={12}>
                <Box className="button-container">
                  <Button
                    className="skip-button"
                    onClick={() =>
                      navigate(
                        "/review-complete"
                      )
                    }
                  >
                    Skip For Now
                  </Button>

                  <Box className="right-buttons">
                    <Button
                      variant="outlined"
                      onClick={() =>
                        navigate(
                          "/insurance-information"
                        )
                      }
                    >
                      Go Back
                    </Button>

                    <Button
                      variant="contained"
                      type="submit"
                    >
                      Create Unique
                      ID
                    </Button>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </form>
        )}
      </Formik>
    </Paper>
  );
};

export default HealthRecords;