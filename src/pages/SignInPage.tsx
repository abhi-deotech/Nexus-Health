// Nexus Health — Sign In Page
import { Title, Text } from '@mantine/core';
import { SignInForm } from '@medplum/react';
import { IconShieldCheck } from '@tabler/icons-react';
import type { JSX } from 'react';
import { useNavigate } from 'react-router';
import { getConfig } from '../config';

export function SignInPage(): JSX.Element {
  const navigate = useNavigate();
  return (
    <SignInForm
      googleClientId={getConfig().googleClientId}
      onSuccess={() => navigate('/')?.catch(console.error)}
      onRegister={() => navigate('/register')?.catch(console.error)}
      clientId={getConfig().clientId}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
        <IconShieldCheck size={28} color="#0066FF" />
        <Title order={3} style={{ fontWeight: 700, color: '#1A202C' }}>
          Nexus Health
        </Title>
      </div>
      <Text size="sm" c="dimmed" ta="center">
        HIPAA-Compliant Healthcare Platform
      </Text>
    </SignInForm>
  );
}
