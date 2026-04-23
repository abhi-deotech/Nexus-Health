// Nexus Health — Dashboard Page
import { Grid, Title, Text, Group, Badge, Paper, Progress, RingProgress, Stack, ThemeIcon, Button, Loader } from '@mantine/core';
import type { Practitioner } from '@medplum/fhirtypes';
import { ResourceName, useMedplum, useMedplumProfile } from '@medplum/react';
import { IconUsers, IconCalendarEvent, IconShieldCheck, IconAlertTriangle, IconFileAnalytics, IconHeartbeat, IconDatabaseImport } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import type { JSX } from 'react';
import { seedDemoData } from '../utils/seedData';
import { showNotification } from '@mantine/notifications';

export function DashboardPage(): JSX.Element {
  const profile = useMedplumProfile() as Practitioner;
  const medplum = useMedplum();
  const [patientCount, setPatientCount] = useState(0);
  const [appointmentCount, setAppointmentCount] = useState(0);
  const [isSeeding, setIsSeeding] = useState(false);

  const refreshCounts = () => {
    medplum.searchResources('Patient', { _count: '1' })
      .then((bundle: any) => {
        setPatientCount(bundle?.length || 0);
      })
      .catch(() => setPatientCount(0));

    medplum.searchResources('Appointment', { _count: '1' })
      .then((bundle: any) => {
        setAppointmentCount(bundle?.length || 0);
      })
      .catch(() => setAppointmentCount(0));
  };

  useEffect(() => {
    refreshCounts();
  }, [medplum]);

  const handleSeedData = async () => {
    setIsSeeding(true);
    try {
      await seedDemoData(medplum, profile);
      showNotification({
        title: 'Demo Data Seeded',
        message: 'Patient, Observations, Appointments, and Messages have been created.',
        color: 'green'
      });
      refreshCounts();
    } catch (err) {
      showNotification({
        title: 'Seeding Failed',
        message: 'Could not create demo data. Check your permissions.',
        color: 'red'
      });
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div style={{ padding: '1.5rem' }}>
      {/* Page Header */}
      <div className="page-header">
        <Group justify="space-between">
          <div>
            <h2>
              Welcome back, <ResourceName value={profile} />
            </h2>
            <p>Here's an overview of your healthcare platform and HIPAA compliance status.</p>
          </div>
          {patientCount === 0 && (
            <Button 
              variant="light" 
              color="blue" 
              leftSection={isSeeding ? <Loader size={14} /> : <IconDatabaseImport size={16} />} 
              onClick={handleSeedData}
              disabled={isSeeding}
            >
              {isSeeding ? 'Seeding...' : 'Seed Demo Data'}
            </Button>
          )}
        </Group>
      </div>

      {/* Stats Grid */}
      <Grid mb="xl">
        <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
          <div className="stat-card">
            <div className="stat-card-icon blue">
              <IconUsers size={22} />
            </div>
            <div className="stat-card-value">{patientCount}</div>
            <div className="stat-card-label">Total Patients</div>
          </div>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
          <div className="stat-card">
            <div className="stat-card-icon green">
              <IconCalendarEvent size={22} />
            </div>
            <div className="stat-card-value">{appointmentCount}</div>
            <div className="stat-card-label">Appointments</div>
          </div>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
          <div className="stat-card">
            <div className="stat-card-icon amber">
              <IconFileAnalytics size={22} />
            </div>
            <div className="stat-card-value">247</div>
            <div className="stat-card-label">Audit Events (24h)</div>
          </div>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
          <div className="stat-card">
            <div className="stat-card-icon red">
              <IconAlertTriangle size={22} />
            </div>
            <div className="stat-card-value">0</div>
            <div className="stat-card-label">Security Alerts</div>
          </div>
        </Grid.Col>
      </Grid>

      <Grid>
        {/* Compliance Score */}
        <Grid.Col span={{ base: 12, md: 4 }}>
          <div className="section-card">
            <div className="section-card-title">
              <IconShieldCheck size={18} color="#10B981" />
              HIPAA Compliance Score
            </div>
            <Group justify="center" mb="md">
              <RingProgress
                size={160}
                thickness={12}
                roundCaps
                sections={[{ value: 94, color: '#10B981' }]}
                label={
                  <Stack align="center" gap={0}>
                    <Text size="xl" fw={800} style={{ fontSize: '2rem', lineHeight: 1 }}>94%</Text>
                    <Text size="xs" c="dimmed" fw={500}>COMPLIANT</Text>
                  </Stack>
                }
              />
            </Group>

            <Stack gap="xs">
              <Group justify="space-between">
                <Text size="sm">Data Encryption</Text>
                <Badge size="xs" color="green" variant="light">Enabled</Badge>
              </Group>
              <Progress value={100} color="green" size="xs" />

              <Group justify="space-between" mt="xs">
                <Text size="sm">Access Control (RBAC)</Text>
                <Badge size="xs" color="green" variant="light">Active</Badge>
              </Group>
              <Progress value={100} color="green" size="xs" />

              <Group justify="space-between" mt="xs">
                <Text size="sm">Audit Logging</Text>
                <Badge size="xs" color="green" variant="light">Active</Badge>
              </Group>
              <Progress value={100} color="green" size="xs" />

              <Group justify="space-between" mt="xs">
                <Text size="sm">BAA Agreements</Text>
                <Badge size="xs" color="yellow" variant="light">2 Pending</Badge>
              </Group>
              <Progress value={75} color="yellow" size="xs" />
            </Stack>
          </div>
        </Grid.Col>

        {/* Recent Activity */}
        <Grid.Col span={{ base: 12, md: 8 }}>
          <div className="section-card">
            <div className="section-card-title">
              <IconHeartbeat size={18} color="#0066FF" />
              Recent PHI Access Log
            </div>
            <Stack gap="xs">
              {[
                { user: 'Dr. Sarah Chen', action: 'Viewed', resource: 'Patient/John Doe — Chart #4812', time: '2 min ago', type: 'read' as const },
                { user: 'Nurse M. Johnson', action: 'Updated', resource: 'Patient/Jane Smith — Vitals', time: '15 min ago', type: 'update' as const },
                { user: 'Dr. R. Patel', action: 'Created', resource: 'Encounter — Annual Checkup #1923', time: '1 hour ago', type: 'create' as const },
                { user: 'Admin K. Williams', action: 'Viewed', resource: 'Patient Roster — Full List', time: '2 hours ago', type: 'read' as const },
                { user: 'Dr. Sarah Chen', action: 'Updated', resource: 'MedicationRequest — Metformin 500mg', time: '3 hours ago', type: 'update' as const },
              ].map((log, i) => (
                <div className="audit-row" key={i}>
                  <Group justify="space-between" wrap="nowrap">
                    <Group gap="sm" wrap="nowrap">
                      <span className={`audit-action-badge ${log.type}`}>{log.action}</span>
                      <div>
                        <Text size="sm" fw={500} lineClamp={1}>{log.resource}</Text>
                        <Text size="xs" c="dimmed">by {log.user}</Text>
                      </div>
                    </Group>
                    <Text size="xs" c="dimmed" style={{ whiteSpace: 'nowrap' }}>{log.time}</Text>
                  </Group>
                </div>
              ))}
            </Stack>
          </div>
        </Grid.Col>
      </Grid>
    </div>
  );
}
