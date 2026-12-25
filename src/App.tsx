
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
const Index = lazy(() => import("./pages/Index"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const Pricing = lazy(() => import("./pages/Pricing"));
const PostJob = lazy(() => import("./pages/PostJob"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Features = lazy(() => import("./pages/Features"));
const Solutions = lazy(() => import("./pages/Solutions"));
const ARC = lazy(() => import("./pages/ARC"));
const PrimeHR = lazy(() => import("./pages/agents/PrimeHR"));
const Optimus = lazy(() => import("./pages/agents/Optimus"));
const Monica = lazy(() => import("./pages/agents/Monica"));
const Nova = lazy(() => import("./pages/agents/Nova"));
const Orion = lazy(() => import("./pages/agents/Orion"));
const Onix = lazy(() => import("./pages/agents/Onix"));
const Maxx = lazy(() => import("./pages/agents/Maxx"));
const Archie = lazy(() => import("./pages/agents/Archie"));
const Laxmi = lazy(() => import("./pages/agents/Laxmi"));
const Aura = lazy(() => import("./pages/agents/Aura"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Careers = lazy(() => import("./pages/Careers"));
const Blog = lazy(() => import("./pages/Blog"));
const Verification = lazy(() => import("./pages/Verification"));
const EnterpriseSolutions = lazy(() => import("./pages/EnterpriseSolutions"));
const AiScreening = lazy(() => import("./pages/AiScreening"));
const FindJobs = lazy(() => import("./pages/FindJobs"));
const PracticeInterview = lazy(() => import("./pages/PracticeInterview"));
const InterviewSession = lazy(() => import("./pages/InterviewSession"));
const Resources = lazy(() => import("./pages/Resources"));
const AIInterview = lazy(() => import("./pages/AIInterview"));
const AIVideoInterview = lazy(() => import("./pages/AIVideoInterview"));
const UserDashboard = lazy(() => import("./pages/UserDashboard"));
const Chatbot = lazy(() => import("./pages/Chatbot"));
const ResumeManager = lazy(() => import("./pages/ResumeManager"));
const JobSeekerDashboard = lazy(() => import("./pages/JobSeekerDashboard"));
const CompanyDashboard = lazy(() => import("./pages/CompanyDashboard"));
const IntegrationSettings = lazy(() => import("./pages/IntegrationSettings"));
const VerifyProfile = lazy(() => import("./pages/VerifyProfile"));
const JobApplication = lazy(() => import("./pages/JobApplication"));
const DashboardSelector = lazy(() => import("./components/dashboard/DashboardSelector"));
import ProtectedRoute from "./components/auth/ProtectedRoute";

const App = () => {
  const [queryClient] = useState(() => new QueryClient());
  
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Suspense fallback={<div className="flex min-h-screen items-center justify-center" role="status">Loading Zordie…</div>}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/features" element={<Features />} />
                <Route path="/solutions" element={<Solutions />} />
                <Route path="/arc" element={<ARC />} />
                <Route path="/arc/prime-hr" element={<PrimeHR />} />
                <Route path="/arc/optimus" element={<Optimus />} />
                <Route path="/arc/monica" element={<Monica />} />
                <Route path="/arc/nova" element={<Nova />} />
                <Route path="/arc/orion" element={<Orion />} />
                <Route path="/arc/onix" element={<Onix />} />
                <Route path="/arc/maxx" element={<Maxx />} />
                <Route path="/arc/archie" element={<Archie />} />
                <Route path="/arc/laxmi" element={<Laxmi />} />
                <Route path="/arc/aura" element={<Aura />} />
                <Route path="/dashboard-selector" element={<DashboardSelector />} />
                <Route path="/dashboard" element={
                  <ProtectedRoute requiresRole="hr">
                    <Dashboard />
                  </ProtectedRoute>
                } />
                <Route path="/user-dashboard" element={
                  <ProtectedRoute>
                    <UserDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/job-seeker-dashboard" element={
                  <ProtectedRoute requiresRole="jobseeker">
                    <JobSeekerDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/company-dashboard" element={
                  <ProtectedRoute requiresRole="hr">
                    <CompanyDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/integration-settings" element={
                  <ProtectedRoute requiresRole="hr">
                    <IntegrationSettings />
                  </ProtectedRoute>
                } />
                <Route path="/resumes" element={
                  <ProtectedRoute>
                    <ResumeManager />
                  </ProtectedRoute>
                } />
                <Route path="/chat" element={
                  <ProtectedRoute>
                    <Chatbot />
                  </ProtectedRoute>
                } />
                <Route path="/post-job" element={
                  <ProtectedRoute requiresRole="hr">
                    <PostJob />
                  </ProtectedRoute>
                } />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/verification" element={<Verification />} />
                <Route path="/enterprise" element={<EnterpriseSolutions />} />
                <Route path="/ai-screening" element={
                  <ProtectedRoute requiresRole="hr">
                    <AiScreening />
                  </ProtectedRoute>
                } />
                <Route path="/ai-video-interview" element={
                  <ProtectedRoute requiresRole="hr">
                    <AIVideoInterview />
                  </ProtectedRoute>
                } />
                <Route path="/find-jobs" element={<FindJobs />} />
                <Route path="/verify-profile" element={
                  <ProtectedRoute>
                    <VerifyProfile />
                  </ProtectedRoute>
                } />
                <Route path="/practice-interview" element={
                  <ProtectedRoute requiresRole="jobseeker">
                    <PracticeInterview />
                  </ProtectedRoute>
                } />
                <Route path="/interview-session" element={
                  <ProtectedRoute requiresRole="jobseeker">
                    <InterviewSession />
                  </ProtectedRoute>
                } />
                <Route path="/ai-interview" element={
                  <ProtectedRoute>
                    <AIInterview />
                  </ProtectedRoute>
                } />
                <Route path="/resources" element={<Resources />} />
                <Route path="/job-application/:jobId" element={
                  <ProtectedRoute>
                    <JobApplication />
                  </ProtectedRoute>
                } />
                <Route path="*" element={<NotFound />} />
              </Routes>
              </Suspense>
            </BrowserRouter>
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
