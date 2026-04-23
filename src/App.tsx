// Nexus Health — App Shell with Full Navigation
import { AppShell, ErrorBoundary, Loading, useMedplum, useMedplumProfile } from '@medplum/react';
import {
  IconDashboard, IconUsers, IconCalendarEvent, IconFileAnalytics,
  IconShieldCheck, IconShieldLock, IconMail, IconActivity
} from '@tabler/icons-react';
import { Suspense } from 'react';
import type { JSX } from 'react';
import { Route, Routes } from 'react-router';
import { PatientHistory } from './components/PatientHistory';
import { PatientOverview } from './components/PatientOverview';
import { Timeline } from './components/Timeline';
import { DashboardPage } from './pages/DashboardPage';
import { PatientsPage } from './pages/HomePage';
import { LandingPage } from './pages/LandingPage';
import { PatientPage } from './pages/PatientPage';
import { ResourcePage } from './pages/ResourcePage';
import { ResourceCreatePage } from './pages/ResourceCreatePage';
import { RegisterPage } from './pages/RegisterPage';
import { SignInPage } from './pages/SignInPage';
import { AuditTrailPage } from './pages/AuditTrailPage';
import { CompliancePage } from './pages/CompliancePage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { DiagnosticsPage } from './pages/DiagnosticsPage';
import { MessagingPage } from './pages/MessagingPage';
import { SessionTimeout } from './components/SessionTimeout';

export function App(): JSX.Element | null {
  const medplum = useMedplum();
  const profile = useMedplumProfile();

  if (medplum.isLoading()) {
    return null;
  }

  return (
    <AppShell
      logo={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <IconShieldLock size={24} color="#0066FF" />
          <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1A202C' }}>
            Nexus <span style={{ color: '#0066FF' }}>Health</span>
          </span>
        </div>
      }
      menus={[
        {
          title: 'Overview',
          links: [
            { icon: <IconDashboard />, label: 'Dashboard', href: '/' },
          ],
        },
        {
          title: 'Clinical',
          links: [
            { icon: <IconUsers />, label: 'Patients', href: '/patients' },
            { icon: <IconCalendarEvent />, label: 'Appointments', href: '/appointments' },
            { icon: <IconMail />, label: 'Secure Messaging', href: '/messages' },
            { icon: <IconActivity />, label: 'Diagnostics', href: '/diagnostics' },
          ],
        },
        {
          title: 'HIPAA Compliance',
          links: [
            { icon: <IconFileAnalytics />, label: 'Audit Trail', href: '/audit' },
            { icon: <IconShieldCheck />, label: 'Compliance', href: '/compliance' },
          ],
        },
      ]}
    >
      <SessionTimeout />
      <ErrorBoundary>
        <Suspense fallback={<Loading />}>
          <Routes>
            {/* Landing & Auth */}
            <Route path="/" element={profile ? <DashboardPage /> : <LandingPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Clinical */}
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/Patient/new" element={<ResourceCreatePage />} />
            <Route path="/Patient/:id" element={<PatientPage />}>
              <Route index element={<PatientOverview />} />
              <Route path="overview" element={<PatientOverview />} />
              <Route path="timeline" element={<Timeline />} />
              <Route path="history" element={<PatientHistory />} />
            </Route>
            <Route path="/appointments" element={<AppointmentsPage />} />
            <Route path="/Appointment/new" element={<ResourceCreatePage />} />
            <Route path="/messages" element={<MessagingPage />} />
            <Route path="/diagnostics" element={<DiagnosticsPage />} />

            {/* HIPAA Compliance */}
            <Route path="/audit" element={<AuditTrailPage />} />
            <Route path="/compliance" element={<CompliancePage />} />

            {/* Generic Resource Views */}
            <Route path="/:resourceType/:id" element={<ResourcePage />} />
            <Route path="/:resourceType/:id/_history/:versionId" element={<ResourcePage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </AppShell>
  );
}
