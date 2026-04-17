import React from "react";
import HomePage from "./pages/homePage";
import MainLayout from "./components/layout/mainLayout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import StudentPage from "./pages/StudentPage";
import AddNewStudent from "./pages/AddNewStudent";
import Inbox from "./pages/Inbox";
import LessonPage from "./pages/LessonPage";
import TaskPage from "./pages/TaskPage";
import CalendarPage from "./pages/CalendarPage";
import SettingsPage from "./pages/SettingsPage";
import ReportsPage from "./pages/ReportsPage";
import SignInPage from "./pages/signInPage";
import AssessmentCreator from "./pages/AssessmentCreator";
import AssessmentList from "./pages/AssessmentList";
import TakeAssessment from "./pages/TakeAssessment";
import ViewSubmission from "./pages/ViewSubmission";
import MyResults from "./pages/MyResults";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/student" element={<StudentPage />} />
          <Route path="/add-student" element={<AddNewStudent />} />
          <Route path="/inbox" element={<Inbox />} />
          <Route path="/lesson" element={<LessonPage />} />
          <Route path="/task" element={<TaskPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/assessments" element={<AssessmentList />} />
          <Route path="/assessments/create" element={<AssessmentCreator />} />
          <Route path="/assessments/take/:assessmentId" element={<TakeAssessment />} />
          <Route path="/assessments/results/:submissionId" element={<ViewSubmission />} />
          <Route path="/my-results" element={<MyResults />} />
        </Route>
        <Route path="/signin" element={<SignInPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;