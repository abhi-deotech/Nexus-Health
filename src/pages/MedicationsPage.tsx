// Nexus Health — Medications Page
// FHIR MedicationRequest resources
import { Text, Group, Paper, Button } from '@mantine/core';
import { getReferenceString } from '@medplum/core';
import { Document, SearchControl, useMedplumNavigate } from '@medplum/react';
import { IconPill, IconShieldCheck, IconPlus } from '@tabler/icons-react';
import type { JSX } from 'react';

export function MedicationsPage(): JSX.Element {
  const navigate = useMedplumNavigate();

  return (
    <div style={{ padding: '1.5rem' }}>
      <div className="page-header">
        <Group justify="space-between" align="flex-start">
          <div>
            <h2>Medication Orders</h2>
            <p>Manage prescriptions and medication requests across all patients.</p>
          </div>
          <Button
            leftSection={<IconPlus size={16} />}
            variant="gradient"
            gradient={{ from: '#0066FF', to: '#0047B3' }}
            onClick={() => navigate('/MedicationRequest/new')}
          >
            New Prescription
          </Button>
        </Group>
      </div>

      <Paper p="sm" mb="lg" radius="md" style={{ background: 'linear-gradient(135deg, #E8F0FE 0%, #E6FAF5 100%)', border: '1px solid rgba(0,102,255,0.1)' }}>
        <Group gap="sm">
          <IconShieldCheck size={18} color="#10B981" />
          <Text size="sm" fw={500} c="#1A202C">
            Medication data is classified as PHI. Prescription history access requires authorized role and generates an audit event.
          </Text>
        </Group>
      </Paper>

      <Document>
        <SearchControl
          search={{
            resourceType: 'MedicationRequest',
            fields: ['status', 'intent', 'subject', 'authored-on'],
          }}
          onClick={(e) => navigate(`/${getReferenceString(e.resource)}`)}
          onNew={() => navigate('/MedicationRequest/new')}
        />
      </Document>
    </div>
  );
}
