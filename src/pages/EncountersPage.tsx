// Nexus Health — Encounters Page
// FHIR Encounter resources — tracks patient visits
import { Text, Group, Paper, Button } from '@mantine/core';
import { getReferenceString } from '@medplum/core';
import { Document, SearchControl, useMedplumNavigate } from '@medplum/react';
import { IconStethoscope, IconShieldCheck, IconPlus } from '@tabler/icons-react';
import type { JSX } from 'react';

export function EncountersPage(): JSX.Element {
  const navigate = useMedplumNavigate();

  return (
    <div style={{ padding: '1.5rem' }}>
      <div className="page-header">
        <Group justify="space-between" align="flex-start">
          <div>
            <h2>Clinical Encounters</h2>
            <p>Track and manage patient visits, admissions, and consultations.</p>
          </div>
          <Button
            leftSection={<IconPlus size={16} />}
            variant="gradient"
            gradient={{ from: '#0066FF', to: '#0047B3' }}
            onClick={() => navigate('/Encounter/new')}
          >
            New Encounter
          </Button>
        </Group>
      </div>

      <Paper p="sm" mb="lg" radius="md" style={{ background: 'linear-gradient(135deg, #E8F0FE 0%, #E6FAF5 100%)', border: '1px solid rgba(0,102,255,0.1)' }}>
        <Group gap="sm">
          <IconShieldCheck size={18} color="#10B981" />
          <Text size="sm" fw={500} c="#1A202C">
            Encounter records are classified as PHI. All access is logged per HIPAA § 164.312(b).
          </Text>
        </Group>
      </Paper>

      <Document>
        <SearchControl
          search={{
            resourceType: 'Encounter',
            fields: ['status', 'class', 'subject', 'period'],
          }}
          onClick={(e) => navigate(`/${getReferenceString(e.resource)}`)}
          onNew={() => navigate('/Encounter/new')}
        />
      </Document>
    </div>
  );
}
