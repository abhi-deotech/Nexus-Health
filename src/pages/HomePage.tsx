// Nexus Health — Patients Page (enhanced HomePage)
import { Title, Text, Group, Paper, Button } from '@mantine/core';
import { getReferenceString } from '@medplum/core';
import type { Practitioner } from '@medplum/fhirtypes';
import { Document, SearchControl, useMedplumNavigate, useMedplumProfile } from '@medplum/react';
import { IconUserPlus, IconShieldCheck } from '@tabler/icons-react';
import type { JSX } from 'react';
import { Outlet } from 'react-router';

export function PatientsPage(): JSX.Element {
  const profile = useMedplumProfile() as Practitioner;
  const navigate = useMedplumNavigate();

  return (
    <div style={{ padding: '1.5rem' }}>
      <div className="page-header">
        <Group justify="space-between" align="flex-start">
          <div>
            <h2>Patient Records</h2>
            <p>Manage and access patient health information. All access is audited per HIPAA requirements.</p>
          </div>
          <Button
            leftSection={<IconUserPlus size={16} />}
            variant="gradient"
            gradient={{ from: '#0066FF', to: '#0047B3' }}
            onClick={() => navigate('/Patient/new')}
          >
            Register Patient
          </Button>
        </Group>
      </div>

      {/* HIPAA Notice */}
      <Paper p="sm" mb="lg" radius="md" style={{ background: 'linear-gradient(135deg, #E8F0FE 0%, #E6FAF5 100%)', border: '1px solid rgba(0,102,255,0.1)' }}>
        <Group gap="sm">
          <IconShieldCheck size={18} color="#10B981" />
          <Text size="sm" fw={500} c="#1A202C">
            Patient records contain PHI. Viewing, creating, or modifying records will generate an audit event per HIPAA § 164.312(b).
          </Text>
        </Group>
      </Paper>

      <Document>
        <SearchControl
          search={{ resourceType: 'Patient', fields: ['name', 'birthdate', 'gender'] }}
          onClick={(e) => navigate(`/${getReferenceString(e.resource)}`)}
          onNew={() => navigate('/Patient/new')}
        />
      </Document>
      <Outlet />
    </div>
  );
}
