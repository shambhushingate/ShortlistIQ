import { Navigate, Route, Routes } from "react-router-dom";
import { WorkspaceLayout } from "@/layouts/workspace-layout";
import { LandingPage } from "@/pages/landing-page";
import { AuthLoginPage } from "@/pages/auth-login-page";
import { AuthRegisterPage } from "@/pages/auth-register-page";
import { RoleSelectionPage } from "@/pages/role-selection-page";
import { CandidateDashboardPage } from "@/pages/candidate-dashboard-page";
import { ResumePage } from "@/pages/resume-page";
import { JobMatchPage } from "@/pages/job-match-page";
import { ApplicationsPage } from "@/pages/applications-page";
import { StrictInterviewPage } from "@/pages/strict-interview-page";
import { ReportsPage } from "@/pages/reports-page";
import { SettingsPage } from "@/pages/settings-page";
import { RecruiterDashboardPage } from "@/pages/recruiter-dashboard-page";
import { PostJobPage } from "@/pages/post-job-page";
import { ActiveJobsPage } from "@/pages/active-jobs-page";
import { RecruiterCandidatesPage } from "@/pages/recruiter-candidates-page";
import { RecruiterCandidateProfilePage } from "@/pages/recruiter-candidate-profile-page";
import { InterviewResultsPage } from "@/pages/interview-results-page";
import { RecruiterAnalyticsPage } from "@/pages/recruiter-analytics-page";
import { AdminPage } from "@/pages/admin-page";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth/login" element={<AuthLoginPage />} />
      <Route path="/auth/register" element={<AuthRegisterPage />} />
      <Route path="/role-selection" element={<RoleSelectionPage />} />

      <Route element={<WorkspaceLayout role="candidate" />}>
        <Route path="/candidate/dashboard" element={<CandidateDashboardPage />} />
        <Route path="/candidate/resume" element={<ResumePage />} />
        <Route path="/candidate/matches" element={<JobMatchPage />} />
        <Route path="/candidate/applications" element={<ApplicationsPage />} />
        <Route path="/candidate/interview" element={<StrictInterviewPage />} />
        <Route path="/candidate/reports" element={<ReportsPage />} />
        <Route path="/candidate/settings" element={<SettingsPage />} />
      </Route>

      <Route element={<WorkspaceLayout role="recruiter" />}>
        <Route path="/recruiter/dashboard" element={<RecruiterDashboardPage />} />
        <Route path="/recruiter/post-job" element={<PostJobPage />} />
        <Route path="/recruiter/active-jobs" element={<ActiveJobsPage />} />
        <Route path="/recruiter/candidates" element={<RecruiterCandidatesPage />} />
        <Route path="/recruiter/candidate/:id" element={<RecruiterCandidateProfilePage />} />
        <Route path="/recruiter/interview-results" element={<InterviewResultsPage />} />
        <Route path="/recruiter/analytics" element={<RecruiterAnalyticsPage />} />
      </Route>

      <Route element={<WorkspaceLayout role="admin" />}>
        <Route path="/admin" element={<AdminPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
