// Nexus Health — Appointments Page
// Uses FHIR Appointment resources
import { Title, Text, Group, Badge, Stack, Button, Paper, ThemeIcon } from '@mantine/core';
import { getReferenceString } from '@medplum/core';
import { Document, SearchControl, useMedplum, useMedplumNavigate } from '@medplum/react';
import { IconCalendarPlus, IconCalendarEvent, IconShieldCheck } from '@tabler/icons-react';
import type { JSX } from 'react';

export function AppointmentsPage(): JSX.Element {
  const navigate = useMedplumNavigate();
  const medplum = useMedplum();

  return (
    <div style={{ padding: '1.5rem' }}>
      <div className="page-header">
        <Group justify="space-between" align="flex-start">
          <div>
            <h2>Appointments</h2>
            <p>Manage patient appointments. All schedule data is encrypted and access is logged.</p>
          </div>
          <Button
            leftSection={<IconCalendarPlus size={16} />}
            variant="gradient"
            gradient={{ from: '#0066FF', to: '#0047B3' }}
            onClick={() => navigate('/Appointment/new')}
          >
            New Appointment
          </Button>
        </Group>
      </div>

      {/* HIPAA Notice */}
      <Paper p="sm" mb="lg" radius="md" style={{ background: 'linear-gradient(135deg, #E8F0FE 0%, #E6FAF5 100%)', border: '1px solid rgba(0,102,255,0.1)' }}>
        <Group gap="sm">
          <IconShieldCheck size={18} color="#10B981" />
          <Text size="sm" fw={500} c="#1A202C">
            Appointment records are classified as PHI. Creating or viewing appointments generates an audit event.
          </Text>
        </Group>
      </Paper>

      <Document>
        <SearchControl
          search={{
            resourceType: 'Appointment',
            fields: ['status', 'start', 'end', 'participant'],
          }}
          onClick={(e) => navigate(`/${getReferenceString(e.resource)}`)}
          onNew={() => navigate('/Appointment/new')}
        />
      </Document>
    </div>
  );
}
