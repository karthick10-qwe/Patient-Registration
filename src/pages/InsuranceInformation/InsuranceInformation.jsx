import { useState } from "react";
import { Formik } from "formik";
import {
  Grid,
  Paper,
  TextField,
  MenuItem,
  Button,
  Typography,
  Box,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";

import { useNavigate } from "react-router-dom";

import { usePatient } from "../../context/PatientContext";

import validationSchema from "./validationSchema";
import insuranceProviders from "../../data/insuranceProviders";

import "./InsuranceInformation.scss";

const InsuranceInformation = () => {
  const navigate = useNavigate();

  const { updateSection } =
    usePatient();

  const [uploadedFiles, setUploadedFiles] =
    useState([]);

  const initialValues = {
    insuranceProvider: "",
    policyNumber: "",
    insuranceCards: [],
    cardConfirmed: false,
  };

  const handleSubmit = (values) => {
    updateSection(
      "insuranceInformation",
      {
        ...values,
        insuranceCards:
          uploadedFiles,
      }
    );

    navigate(
      "/health-records"
    );
  };

  const handleFileUpload = (
    event
  ) => {
    const files = Array.from(
      event.target.files
    );

    const formattedFiles =
      files.map((file) => ({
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
      }));

    setUploadedFiles(
      (previous) => [
        ...previous,
        ...formattedFiles,
      ]
    );
  };

  const removeFile = (id) => {
    setUploadedFiles(
      uploadedFiles.filter(
        (file) =>
          file.id !== id
      )
    );
  };

  return (
    <Paper className="insurance-card">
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
          values,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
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
              {/* Insurance Provider */}

              <Grid size={12}>
                <Typography className="field-label">
                  Insurance
                  Provider
                </Typography>

                <TextField
                  select
                  fullWidth
                  name="insuranceProvider"
                  value={
                    values.insuranceProvider
                  }
                  onChange={
                    handleChange
                  }
                  onBlur={
                    handleBlur
                  }
                >
                  {insuranceProviders.map(
                    (
                      provider
                    ) => (
                      <MenuItem
                        key={
                          provider
                        }
                        value={
                          provider
                        }
                      >
                        {
                          provider
                        }
                      </MenuItem>
                    )
                  )}
                </TextField>
              </Grid>

              {/* Policy Number */}

              <Grid size={12}>
                <Typography className="field-label">
                  Customer ID /
                  Policy Number
                </Typography>

                <TextField
                  fullWidth
                  name="policyNumber"
                  placeholder="Enter Customer ID / Policy Number"
                  value={
                    values.policyNumber
                  }
                  onChange={
                    handleChange
                  }
                  onBlur={
                    handleBlur
                  }
                />
              </Grid>

              {/* Upload Area */}

              <Grid size={12}>
                <Typography className="field-label">
                  Upload Insurance
                  Card (Optional)
                </Typography>

                <Box className="upload-box">
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.pdf"
                    id="insurance-upload"
                    hidden
                    onChange={
                      handleFileUpload
                    }
                  />

                  <label htmlFor="insurance-upload">
                    <Box className="upload-content">
                      <CloudUploadOutlinedIcon className="upload-icon" />

                      <Typography>
                        Drag and drop
                        your insurance
                        files here, or
                      </Typography>

                      <Typography className="browse-text">
                        Browse
                      </Typography>

                      <Typography className="file-info">
                        JPG, PNG or PDF
                        Max 5MB
                      </Typography>
                    </Box>
                  </label>
                </Box>

                <FormControlLabel
                  control={
                    <Checkbox
                      checked={
                        values.cardConfirmed
                      }
                      onChange={(
                        event
                      ) =>
                        setFieldValue(
                          "cardConfirmed",
                          event.target
                            .checked
                        )
                      }
                    />
                  }
                  label="Make sure the card is clear and all details are visible"
                />
              </Grid>

              {/* Uploaded Files */}

              {uploadedFiles.length >
                0 && (
                <Grid size={12}>
                  <Box className="files-grid">
                    {uploadedFiles.map(
                      (
                        file
                      ) => (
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

                          <Button
                            color="error"
                            size="small"
                            onClick={() =>
                              removeFile(
                                file.id
                              )
                            }
                          >
                            Remove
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
  onClick={() => {
    updateSection(
      "insuranceInformation",
      {}
    );

    navigate(
      "/health-records"
    );
  }}
>
  Skip For Now
</Button>

                  <Box className="right-buttons">
                    <Button
                      variant="outlined"
                      onClick={() =>
                        navigate(
                          "/medical-history"
                        )
                      }
                    >
                      Go Back
                    </Button>

                    <Button
                      variant="contained"
                      type="submit"
                    >
                      Upload Health
                      Records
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

export default InsuranceInformation;