// Nexus Health — Care Plans Page
// FHIR CarePlan resources
import { Text, Group, Paper, Button } from '@mantine/core';
import { getReferenceString } from '@medplum/core';
import { Document, SearchControl, useMedplumNavigate } from '@medplum/react';
import { IconClipboardHeart, IconShieldCheck, IconPlus } from '@tabler/icons-react';
import type { JSX } from 'react';

export function CarePlansPage(): JSX.Element {
  const navigate = useMedplumNavigate();

  return (
    <div style={{ padding: '1.5rem' }}>
      <div className="page-header">
        <Group justify="space-between" align="flex-start">
          <div>
            <h2>Care Plans</h2>
            <p>Create and manage longitudinal care plans for patient treatment programs.</p>
          </div>
          <Button
            leftSection={<IconPlus size={16} />}
            variant="gradient"
            gradient={{ from: '#0066FF', to: '#0047B3' }}
            onClick={() => navigate('/CarePlan/new')}
          >
            New Care Plan
          </Button>
        </Group>
      </div>

      <Paper p="sm" mb="lg" radius="md" style={{ background: 'linear-gradient(135deg, #E8F0FE 0%, #E6FAF5 100%)', border: '1px solid rgba(0,102,255,0.1)' }}>
        <Group gap="sm">
          <IconShieldCheck size={18} color="#10B981" />
          <Text size="sm" fw={500} c="#1A202C">
            Care plans may reference sensitive clinical conditions and treatment protocols. Access follows minimum necessary principle.
          </Text>
        </Group>
      </Paper>

      <Document>
        <SearchControl
          search={{
            resourceType: 'CarePlan',
            fields: ['status', 'intent', 'subject', 'period'],
          }}
          onClick={(e) => navigate(`/${getReferenceString(e.resource)}`)}
          onNew={() => navigate('/CarePlan/new')}
        />
      </Document>
    </div>
  );
}
