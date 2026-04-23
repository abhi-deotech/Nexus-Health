import { Text, Group, Stack, Paper, Badge, ThemeIcon, Grid, Card, Center, Loader, ActionIcon, Tooltip } from '@mantine/core';
import { IconActivity, IconFileAnalytics, IconDownload, IconExternalLink, IconMicroscope, IconStethoscope } from '@tabler/icons-react';
import { useSearchResources } from '@medplum/react';
import { DiagnosticReport, Observation } from '@medplum/fhirtypes';
import type { JSX } from 'react';

export function DiagnosticsPage(): JSX.Element {
  const reportsResults = useSearchResources('DiagnosticReport' as any, { _count: 10, _sort: '-_lastUpdated' });
  const reports = reportsResults[0] as DiagnosticReport[] | undefined;
  const loadingReports = reportsResults[1];

  const obsResults = useSearchResources('Observation' as any, { _count: 10, _sort: '-_lastUpdated' });
  const observations = obsResults[0] as Observation[] | undefined;
  const loadingObs = obsResults[1];

  if (loadingReports || loadingObs) {
    return <Center h={400}><Loader variant="dots" /></Center>;
  }

  return (
    <div style={{ padding: '1.5rem' }} className="animate-fade-in">
      <div className="page-header">
        <h2 className="outfit">Diagnostics & Labs</h2>
        <p>Access and review clinical lab results, imaging reports, and diagnostic observations.</p>
      </div>

      <Grid gutter="xl">
        {/* Lab Results Section */}
        <Grid.Col span={{ base: 12, md: 8 }}>
          <div className="section-card">
            <div className="section-card-title outfit">
              <IconMicroscope size={20} />
              Recent Lab Reports
            </div>
            
            <Stack gap="md">
              {reports?.map((report) => (
                <Paper key={report.id} withBorder p="md" radius="md" style={{ transition: 'all 0.2s' }}>
                  <Group justify="space-between">
                    <Group gap="sm">
                      <ThemeIcon variant="light" color="blue" size="lg" radius="md">
                        <IconFileAnalytics size={20} />
                      </ThemeIcon>
                      <div>
                        <Text fw={600} size="sm">{report.code?.text || 'Diagnostic Report'}</Text>
                        <Text size="xs" c="dimmed">Date: {report.effectiveDateTime ? new Date(report.effectiveDateTime).toLocaleDateString() : 'N/A'}</Text>
                      </div>
                    </Group>
                    <Group gap="xs">
                      <Badge color={report.status === 'final' ? 'green' : 'blue'} variant="light">
                        {report.status}
                      </Badge>
                      <Tooltip label="Download PDF">
                        <ActionIcon variant="light" color="gray"><IconDownload size={16} /></ActionIcon>
                      </Tooltip>
                      <Tooltip label="Open in Full View">
                        <ActionIcon variant="light" color="blue"><IconExternalLink size={16} /></ActionIcon>
                      </Tooltip>
                    </Group>
                  </Group>
                </Paper>
              ))}

              {(!reports || reports.length === 0) && (
                <Center p="xl"><Text c="dimmed">No diagnostic reports found.</Text></Center>
              )}
            </Stack>
          </div>
        </Grid.Col>

        {/* Vital Stats Section */}
        <Grid.Col span={{ base: 12, md: 4 }}>
          <div className="section-card">
            <div className="section-card-title outfit">
              <IconStethoscope size={20} />
              Vital Observations
            </div>

            <Stack gap="sm">
              {observations?.map((obs) => (
                <div key={obs.id} className="clinical-card">
                  <Group justify="space-between">
                    <div>
                      <Text size="xs" fw={700} c="dimmed" style={{ textTransform: 'uppercase' }}>{obs.code?.text}</Text>
                      <Text fw={800} size="lg" className="outfit">
                        {obs.valueQuantity?.value} <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>{obs.valueQuantity?.unit}</span>
                      </Text>
                    </div>
                    <Badge variant="dot" color={obs.status === 'final' ? 'green' : 'gray'}>
                      {new Date(obs.issued || '').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Badge>
                  </Group>
                </div>
              ))}

              {(!observations || observations.length === 0) && (
                <Center p="xl"><Text c="dimmed">No observations recorded.</Text></Center>
              )}
            </Stack>
          </div>
        </Grid.Col>
      </Grid>
    </div>
  );
}
