// Nexus Health — Audit Trail Page
// Demonstrates HIPAA § 164.312(b) — Audit Controls
import { Title, Text, Group, Badge, Stack, TextInput, Select, Paper, Pagination, ThemeIcon, Tooltip, Loader, Center } from '@mantine/core';
import { IconSearch, IconShieldCheck, IconInfoCircle } from '@tabler/icons-react';
import { useState } from 'react';
import type { JSX } from 'react';
import { useSearchResources } from '@medplum/react';
import { AuditEvent } from '@medplum/fhirtypes';

function getActionBadgeClass(action: string | undefined): string {
  switch (action) {
    case 'R': return 'read';
    case 'C': return 'create';
    case 'U': return 'update';
    case 'D': return 'delete';
    default: return 'read';
  }
}

function getActionLabel(action: string | undefined): string {
  switch (action) {
    case 'R': return 'Read';
    case 'C': return 'Create';
    case 'U': return 'Update';
    case 'D': return 'Delete';
    default: return 'Access';
  }
}

export function AuditTrailPage(): JSX.Element {
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  // Real Nexus Health search for AuditEvent resources
  const searchResults = useSearchResources('AuditEvent' as any, {
    _count: 10,
    _offset: (page - 1) * 10,
    _sort: '-_lastUpdated',
    ...(actionFilter ? { 'type': actionFilter } : {}),
    ...(searchQuery ? { 'agent-name': searchQuery } : {}),
  });

  const auditEvents = searchResults[0] as AuditEvent[] | undefined;
  const loading = searchResults[1];
  const total = searchResults[2] as number | undefined;

  return (
    <div style={{ padding: '1.5rem' }} className="animate-fade-in">
      <div className="page-header">
        <Group gap="sm" align="center">
          <h2 className="outfit" style={{ margin: 0 }}>Audit Trail</h2>
          <Tooltip label="Required by HIPAA § 164.312(b) — All access to PHI must be logged" withArrow>
            <ThemeIcon size="sm" variant="light" color="blue" radius="xl">
              <IconInfoCircle size={14} />
            </ThemeIcon>
          </Tooltip>
        </Group>
        <p>Complete, tamper-evident log of all Protected Health Information (PHI) access events.</p>
      </div>

      {/* HIPAA Compliance Banner */}
      <Paper p="md" mb="lg" radius="lg" className="glass" style={{ border: '1px solid rgba(0,102,255,0.1)' }}>
        <Group gap="sm">
          <IconShieldCheck size={20} color="#10B981" />
          <Text size="sm" fw={600} className="outfit">
            HIPAA Audit Control Active — All PHI access is automatically logged with user identity, timestamp, and action type.
          </Text>
        </Group>
      </Paper>

      {/* Filters */}
      <Group mb="lg" gap="sm">
        <TextInput
          placeholder="Search by agent name..."
          leftSection={<IconSearch size={16} />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.currentTarget.value)}
          style={{ flex: 1, maxWidth: 400 }}
          radius="md"
        />
        <Select
          placeholder="Filter by action"
          data={[
            { value: 'R', label: 'Read' },
            { value: 'C', label: 'Create' },
            { value: 'U', label: 'Update' },
            { value: 'D', label: 'Delete' }
          ]}
          value={actionFilter}
          onChange={setActionFilter}
          clearable
          style={{ width: 180 }}
          radius="md"
        />
      </Group>

      {/* Audit Events */}
      {loading ? (
        <Center h={200}><Loader variant="dots" /></Center>
      ) : (
        <Stack gap="xs">
          {auditEvents?.map((event) => (
            <div className="audit-row" key={event.id}>
              <Group justify="space-between" wrap="nowrap" style={{ width: '100%' }}>
                <Group gap="md" wrap="nowrap">
                  <span className={`audit-action-badge ${getActionBadgeClass(event.type?.code)}`}>
                    {getActionLabel(event.type?.code)}
                  </span>
                  <div>
                    <Group gap="xs" wrap="nowrap">
                      <Text size="sm" fw={600}>{event.entity?.[0]?.what?.display || 'System Resource'}</Text>
                      <Text size="xs" c="dimmed">({event.entity?.[0]?.what?.reference})</Text>
                    </Group>
                    <Group gap="xs">
                      <Text size="xs" c="dimmed" fw={500}>{event.agent?.[0]?.name || 'Unknown User'}</Text>
                      <Text size="xs" c="dimmed">•</Text>
                      <Text size="xs" c="dimmed">IP: {event.agent?.[0]?.network?.address || 'Localhost'}</Text>
                    </Group>
                  </div>
                </Group>
                <Text size="xs" c="dimmed" style={{ whiteSpace: 'nowrap' }}>
                  {event.recorded ? new Date(event.recorded).toLocaleString() : 'Just now'}
                </Text>
              </Group>
            </div>
          ))}

          {auditEvents?.length === 0 && (
            <Paper p="xl" withBorder radius="md" style={{ textAlign: 'center' }}>
              <Text c="dimmed">No audit events found for the current filters.</Text>
            </Paper>
          )}
        </Stack>
      )}

      <Group justify="center" mt="xl">
        <Pagination total={Math.ceil((total || 0) / 10)} value={page} onChange={setPage} radius="md" />
      </Group>
    </div>
  );
}
