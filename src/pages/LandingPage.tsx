// Nexus Health — Landing Page
import { Button, Stack } from '@mantine/core';
import { IconLock, IconShieldCheck, IconFileAnalytics } from '@tabler/icons-react';
import type { JSX } from 'react';
import { Link } from 'react-router';

export function LandingPage(): JSX.Element {
  return (
    <div className="landing-container">
      <div className="landing-card">
        <h1>
          Secure<span>Health</span> Pro
        </h1>
        <p>
          A HIPAA-compliant healthcare platform built to protect patient data with end-to-end encryption,
          audit trails, and role-based access control.
        </p>

        <div className="landing-features">
          <div className="landing-feature-item">
            <div className="icon-wrap">
              <IconShieldCheck size={20} />
            </div>
            <span>HIPAA Compliant</span>
          </div>
          <div className="landing-feature-item">
            <div className="icon-wrap">
              <IconLock size={20} />
            </div>
            <span>End-to-End Encrypted</span>
          </div>
          <div className="landing-feature-item">
            <div className="icon-wrap">
              <IconFileAnalytics size={20} />
            </div>
            <span>Full Audit Trail</span>
          </div>
        </div>

        <Stack align="center" gap="sm">
          <Button
            component={Link}
            to="/signin"
            size="lg"
            fullWidth
            variant="gradient"
            gradient={{ from: '#0066FF', to: '#00C9A7', deg: 135 }}
            radius="md"
            styles={{
              root: {
                fontWeight: 600,
                fontSize: '0.9rem',
                letterSpacing: '0.3px',
              },
            }}
          >
            Sign In to Your Account
          </Button>
          <Button
            component={Link}
            to="/register"
            size="md"
            fullWidth
            variant="subtle"
            color="gray"
            styles={{
              root: {
                color: '#94A3B8',
                fontWeight: 500,
              },
            }}
          >
            Register a New Organization
          </Button>
        </Stack>
      </div>
    </div>
  );
}
