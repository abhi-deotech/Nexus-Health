// Nexus Health — Custom Registration Page
import {
  Container,
  Group,
  Paper,
  Text,
  Title,
  ThemeIcon,
  Anchor,
  Divider,
  Center
} from '@mantine/core';
import { RegisterForm } from '@medplum/react';
import { IconShieldCheck } from '@tabler/icons-react';
import type { JSX } from 'react';
import { useNavigate, Link } from 'react-router';
import { getConfig } from '../config';

export function RegisterPage(): JSX.Element {
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)',
      padding: '2rem'
    }}>
      <Container size={460}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Group justify="center" gap="sm" mb="xs">
            <ThemeIcon size={32} radius="md" variant="gradient" gradient={{ from: '#0066FF', to: '#00C9A7' }}>
              <IconShieldCheck size={20} />
            </ThemeIcon>
            <Title order={2} style={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
              Nexus <span style={{ color: '#0066FF' }}>Health</span>
            </Title>
          </Group>
          <Text c="dimmed" size="sm">
            Create your HIPAA-compliant practitioner account
          </Text>
        </div>

        <Paper withBorder shadow="xl" p="xl" radius="lg" style={{ backgroundColor: 'white' }}>
          {/* 
            Using Medplum's built-in RegisterForm to handle ReCaptcha and 
            complex registration logic automatically while maintaining our branding.
          */}
          <RegisterForm
            type="project"
            onSuccess={() => navigate('/')?.catch(console.error)}
            googleClientId={getConfig().googleClientId}
            recaptchaSiteKey={getConfig().recaptchaSiteKey}
          />

          <Divider my="lg" label="Already have an account?" labelPosition="center" />

          <Group justify="center">
            <Anchor component={Link} to="/signin" size="sm" fw={500}>
              Sign In
            </Anchor>
          </Group>
        </Paper>

        <Text ta="center" mt="xl" size="xs" c="dimmed">
          Protected by AES-256 Encryption & TLS 1.3
        </Text>
      </Container>
    </div>
  );
}
