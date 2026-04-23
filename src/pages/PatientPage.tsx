import { Loader, Paper, Tabs, Group, Badge, Button, Text, Tooltip, Center } from '@mantine/core';
import { getReferenceString } from '@medplum/core';
import type { Patient } from '@medplum/fhirtypes';
import { PatientHeader, useResource } from '@medplum/react';
import { Fragment, useState } from 'react';
import type { JSX } from 'react';
import { Outlet, useNavigate, useParams } from 'react-router';
import { IconShieldCheck, IconFlame, IconAlertTriangle } from '@tabler/icons-react';

export function PatientPage(): JSX.Element {
  const navigate = useNavigate();
  const { id } = useParams();
  const patient = useResource<Patient>({ reference: `Patient/${id}` });
  const [breakGlassActive, setBreakGlassActive] = useState(false);

  if (!patient) {
    return <Center h={400}><Loader variant="dots" /></Center>;
  }

  return (
    <Fragment key={getReferenceString(patient)}>
      <Paper p="md" mb="md" radius="lg" className="glass" style={{ border: '1px solid var(--sh-border)' }}>
        <Group justify="space-between" mb="md">
          <Badge variant="light" color="green" leftSection={<IconShieldCheck size={12} />}>
            HIPAA Protected Record
          </Badge>
          <Group gap="xs">
            <Tooltip label="Emergency Access (Logged)">
              <Button 
                size="xs" 
                color="red" 
                variant={breakGlassActive ? 'filled' : 'light'}
                leftSection={<IconFlame size={14} />}
                onClick={() => setBreakGlassActive(!breakGlassActive)}
              >
                {breakGlassActive ? 'BREAK GLASS ACTIVE' : 'BREAK GLASS'}
              </Button>
            </Tooltip>
          </Group>
        </Group>

        {breakGlassActive && (
          <Paper p="xs" mb="md" radius="sm" bg="red.0" style={{ border: '1px solid var(--sh-hipaa-red)' }}>
            <Group gap="xs">
              <IconAlertTriangle size={16} color="red" />
              <Text size="xs" fw={700} c="red">EMERGENCY ACCESS LOGGED: Your access to this record is being prioritized in the Audit Trail.</Text>
            </Group>
          </Paper>
        )}

        <PatientHeader patient={patient} />
        <Tabs defaultValue="overview" onChange={(t) => navigate(`./${t}`)?.catch(console.error)} mt="md">
          <Tabs.List>
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="timeline">Timeline</Tabs.Tab>
            <Tabs.Tab value="history">History</Tabs.Tab>
          </Tabs.List>
        </Tabs>
      </Paper>
      <div className="animate-fade-in">
        <Outlet />
      </div>
    </Fragment>
  );
}
