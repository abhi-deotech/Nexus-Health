// Nexus Health — HIPAA-Compliant Healthcare Platform
// Based on Medplum (Apache 2.0)
import { MantineProvider, createTheme } from '@mantine/core';
import '@mantine/core/styles.css';
import { Notifications } from '@mantine/notifications';
import '@mantine/notifications/styles.css';
import { MedplumClient } from '@medplum/core';
import { MedplumProvider } from '@medplum/react';
import '@medplum/react/styles.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import { getConfig } from './config';
import './index.css';

const medplum = new MedplumClient({
  onUnauthenticated: () => (window.location.href = '/'),
  baseUrl: getConfig().baseUrl,
});

const theme = createTheme({
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  primaryColor: 'blue',
  colors: {
    blue: [
      '#E8F0FE', '#C8DBFC', '#A3C2F9', '#7AA8F5', '#518EF2',
      '#0066FF', '#0058DB', '#0047B3', '#003A91', '#002D6F',
    ],
  },
  headings: {
    fontFamily: "'Inter', sans-serif",
    fontWeight: '600',
    sizes: {
      h1: { fontSize: '1.5rem', fontWeight: '700', lineHeight: '1.4' },
      h2: { fontSize: '1.25rem', fontWeight: '600', lineHeight: '1.4' },
      h3: { fontSize: '1rem', fontWeight: '600', lineHeight: '1.5' },
    },
  },
  fontSizes: {
    xs: '0.7rem',
    sm: '0.8rem',
    md: '0.875rem',
    lg: '1rem',
    xl: '1.125rem',
  },
  radius: {
    xs: '4px',
    sm: '6px',
    md: '10px',
    lg: '16px',
    xl: '20px',
  },
  defaultRadius: 'md',
});

const container = document.getElementById('root') as HTMLDivElement;
const root = createRoot(container);
root.render(
  <StrictMode>
    <BrowserRouter>
      <MedplumProvider medplum={medplum}>
        <MantineProvider theme={theme}>
          <Notifications position="top-right" />
          <App />
        </MantineProvider>
      </MedplumProvider>
    </BrowserRouter>
  </StrictMode>
);
