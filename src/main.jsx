import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

// Lazy-load all admin routes — keeps public portfolio bundle small
const AdminLogin = lazy(() => import("./admin/AdminLogin.jsx"));
const AuthGuard = lazy(() => import("./admin/AuthGuard.jsx"));
const AdminLayout = lazy(() => import("./admin/AdminLayout.jsx"));
const AdminHome = lazy(() => import("./admin/AdminHome.jsx"));
const HeroManager = lazy(() => import("./admin/HeroManager.jsx"));
const ProjectManager = lazy(() => import("./admin/ProjectManager.jsx"));
const CertManager = lazy(() => import("./admin/CertManager.jsx"));
const SkillManager = lazy(() => import("./admin/SkillManager.jsx"));
const ResumeManager = lazy(() => import("./admin/ResumeManager.jsx"));
const SettingsManager = lazy(() => import("./admin/SettingsManager.jsx"));
const EducationManager = lazy(() => import("./admin/EducationManager.jsx"));

// Minimal loading fallback for admin chunk
function AdminLoading() {
  return (
    <div className="min-h-screen bg-bg-deep flex items-center justify-center">
      <div className="flex items-center gap-3 text-fg-muted">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="font-mono text-sm">Loading...</span>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Public portfolio — NOT lazy loaded, instant */}
        <Route path="/" element={<App />} />

        {/* Admin routes — lazy loaded, code-split */}
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<AdminLoading />}>
              <AdminLogin />
            </Suspense>
          }
        />

        <Route
          path="/admin"
          element={
            <Suspense fallback={<AdminLoading />}>
              <AuthGuard />
            </Suspense>
          }
        >
          <Route
            element={
              <Suspense fallback={<AdminLoading />}>
                <AdminLayout />
              </Suspense>
            }
          >
            <Route index element={<Suspense fallback={<AdminLoading />}><AdminHome /></Suspense>} />
            <Route path="hero" element={<Suspense fallback={<AdminLoading />}><HeroManager /></Suspense>} />
            <Route path="projects" element={<Suspense fallback={<AdminLoading />}><ProjectManager /></Suspense>} />
            <Route path="certifications" element={<Suspense fallback={<AdminLoading />}><CertManager /></Suspense>} />
            <Route path="skills" element={<Suspense fallback={<AdminLoading />}><SkillManager /></Suspense>} />
            <Route path="education" element={<Suspense fallback={<AdminLoading />}><EducationManager /></Suspense>} />
            <Route path="resume" element={<Suspense fallback={<AdminLoading />}><ResumeManager /></Suspense>} />
            <Route path="settings" element={<Suspense fallback={<AdminLoading />}><SettingsManager /></Suspense>} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
