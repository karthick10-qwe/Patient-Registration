import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import PageHeader from "../components/PageHeader/PageHeader";

import PersonalInformation from "../pages/PersonalInformation/PersonalInformation";
import AdditionalInformation from "../pages/AdditionalInformation/AdditionalInformation";
import MedicalHistory from "../pages/MedicalHistory/MedicalHistory";
import InsuranceInformation from "../pages/InsuranceInformation/InsuranceInformation";
import HealthRecords from "../pages/HealthRecords/HealthRecords";
import ReviewComplete from "../pages/reviewComplete/ReviewComplete";
import PatientSuccess from "../pages/PatientSuccess/PatientSuccess";
import Profile from "../pages/Profile/Profile";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to="/personal-information"
            replace
          />
        }
      />

      <Route
        path="/personal-information"
        element={
          <MainLayout>
            <PageHeader
              title="Personal Information"
              description="Add your basic information to complete your profile and personalize your healthcare journey."
            />
            <PersonalInformation />
          </MainLayout>
        }
      />

      <Route
        path="/additional-information"
        element={
          <MainLayout>
            <PageHeader
              title="Additional Information"
              description="Enhance your profile with optional details for a more personalized healthcare journey."
            />
            <AdditionalInformation />
          </MainLayout>
        }
      />

      <Route
        path="/medical-history"
        element={
          <MainLayout>
            <PageHeader
              title="Medical History"
              description="Add information about your past treatments, medications, and health conditions."
            />
            <MedicalHistory />
          </MainLayout>
        }
      />

      <Route
        path="/insurance-information"
        element={
          <MainLayout>
            <PageHeader
              title="Insurance Information"
              description="Add your insurance information for seamless coverage and claims processing."
            />
            <InsuranceInformation />
          </MainLayout>
        }
      />

      <Route
        path="/health-records"
        element={
          <MainLayout>
            <PageHeader
              title="Upload Health Records"
              description="Keep all your medical documents in one secure and convenient place."
            />
            <HealthRecords />
          </MainLayout>
        }
      />

      <Route
        path="/review-complete"
        element={
          <MainLayout>
            <PageHeader
              title="Review & Complete"
              description="Review your information and create your account credentials to securely access your healthcare services."
            />
            <ReviewComplete />
          </MainLayout>
        }
      />

      <Route
        path="/success"
        element={<PatientSuccess />}
      />

      <Route
        path="/profile"
        element={<Profile />}
      />

      <Route
        path="*"
        element={
          <Navigate
            to="/personal-information"
            replace
          />
        }
      />
    </Routes>
  );
}

export default AppRoutes;