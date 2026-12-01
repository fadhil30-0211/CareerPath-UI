import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { CareerProvider } from "@/lib/career-engine";
import { PublicLayout } from "@/layouts/public-layout";
import { UserLayout } from "@/layouts/user-layout";
import { AdminLayout } from "@/layouts/admin-layout";
import { LandingPage } from "@/pages/public/landing-page";
import { ProfessionsPage } from "@/pages/public/professions-page";
import { AboutPage } from "@/pages/public/about-page";
import { DashboardPage } from "@/pages/public/user/dashboard-page";
import { AssessmentPage } from "@/pages/public/user/assessment-page";
import { RecommendationsPage } from "@/pages/public/user/recommendations-page";
import { RoadmapPage } from "@/pages/public/user/roadmap-page";
import { AdminOverviewPage } from "@/pages/public/admin/admin-overview-page";
import { AdminProfessionsPage } from "@/pages/public/admin/admin-professions-page";
import { AdminCriteriaPage } from "@/pages/public/admin/admin-criteria-page";

export default function App() {
  return (
    <AuthProvider>
      <CareerProvider>
        <BrowserRouter>
          <Routes>
            {/* Rute Publik */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/profesi" element={<ProfessionsPage />} />
              <Route path="/tentang" element={<AboutPage />} />
            </Route>

            {/* Rute Pengguna (Mahasiswa / Pencari Karier) */}
            <Route path="/app" element={<UserLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="asesmen" element={<AssessmentPage />} />
              <Route path="rekomendasi" element={<RecommendationsPage />} />
              <Route path="roadmap" element={<RoadmapPage />} />
            </Route>

            {/* Rute Admin */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverviewPage />} />
              <Route path="profesi" element={<AdminProfessionsPage />} />
              <Route path="kriteria" element={<AdminCriteriaPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CareerProvider>
    </AuthProvider>
  );
}