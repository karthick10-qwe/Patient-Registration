import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const PatientContext =
  createContext();

const initialPatientState = {
  personalInformation: {},
  additionalInformation: {},
  medicalHistory: {},
  insuranceInformation: {},
  healthRecords: {},
  reviewComplete: {},
  profileProgress: 0,
  completedSteps: [],
};

export const PatientProvider = ({
  children,
}) => {
  const [patientData, setPatientData] =
    useState(() => {
      const savedData =
        localStorage.getItem(
          "patientData"
        );

      return savedData
        ? JSON.parse(savedData)
        : initialPatientState;
    });

  useEffect(() => {
    localStorage.setItem(
      "patientData",
      JSON.stringify(patientData)
    );
  }, [patientData]);

  const updateSection = (
    section,
    data
  ) => {
    let progress = 0;

    switch (section) {
      case "personalInformation":
        progress = 10;
        break;

      case "additionalInformation":
        progress = 30;
        break;

      case "medicalHistory":
        progress = 40;
        break;

      case "insuranceInformation":
        progress = 60;
        break;

      case "healthRecords":
        progress = 75;
        break;

      case "reviewComplete":
        progress = 90;
        break;

      case "success":
        progress = 100;
        break;

      default:
        progress = 0;
    }

    setPatientData(
      (previousData) => {
        const updatedData = {
          ...previousData,
          [section]: data,
          profileProgress:
            progress,
          completedSteps: [
            ...new Set([
              ...previousData.completedSteps,
              section,
            ]),
          ],
        };

        console.log(
          "Updated Patient Data:",
          updatedData
        );

        return updatedData;
      }
    );
  };

  const clearPatientData = () => {
    localStorage.removeItem(
      "patientData"
    );

    setPatientData(
      initialPatientState
    );
  };

  return (
    <PatientContext.Provider
      value={{
        patientData,
        updateSection,
        clearPatientData,
      }}
    >
      {children}
    </PatientContext.Provider>
  );
};

export const usePatient = () =>
  useContext(PatientContext);