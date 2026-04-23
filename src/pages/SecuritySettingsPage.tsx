// Nexus Health — Security Settings Page
// Demonstrates HIPAA Technical Safeguards configuration
import {
  Title, Text, Group, Badge, Stack, Paper, Switch, Select,
  TextInput, Button, Divider, ThemeIcon, Grid, Code, Table, Tooltip
} from '@mantine/core';
import {
  IconShieldLock, IconKey, IconClock, IconLock, IconFingerprint,
  IconDeviceDesktop, IconAlertTriangle, IconCheck, IconInfoCircle,
  IconLogout, IconRefresh
} from '@tabler/icons-react';
import { useState } from 'react';
import type { JSX } from 'react';

interface ActiveSession {
  id: string;
  device: string;
  ip: string;
  location: string;
  lastActive: string;
  current: boolean;
}

const MOCK_SESSIONS: ActiveSession[] = [
  { id: '1', device: 'Chrome on Windows 11', ip: '192.168.1.45', location: 'New York, NY', lastActive: 'Now', current: true },
  { id: '2', device: 'Safari on macOS', ip: '10.0.0.23', location: 'Boston, MA', lastActive: '2 hours ago', current: false },
  { id: '3', device: 'Nexus Health Mobile (iOS)', ip: '172.16.0.55', location: 'New York, NY', lastActive: '1 day ago', current: false },
];

export function SecuritySettingsPage(): JSX.Element {
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState('15');
  const [passwordExpiry, setPasswordExpiry] = useState('90');
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [breakGlassAlerts, setBreakGlassAlerts] = useState(true);
  const [ipWhitelisting, setIpWhitelisting] = useState(false);

  return (
    <div style={{ padding: '1.5rem' }}>
      <div className="page-header">
        <h2>Security Settings</h2>
        <p>Configure security controls required for HIPAA compliance. Changes are audit-logged.</p>
      </div>

      <Grid>
        {/* Authentication & Access */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <div className="section-card">
            <div className="section-card-title">
              <IconFingerprint size={18} color="#0066FF" />
              Authentication Controls
              <Badge size="xs" variant="light" color="blue" ml="auto">§ 164.312(d)</Badge>
            </div>

            <Stack gap="lg">
              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Multi-Factor Authentication (MFA)</Text>
                  <Text size="xs" c="dimmed">Require TOTP or authenticator app for all logins</Text>
                </div>
                <Switch
                  checked={mfaEnabled}
                  onChange={(e) => setMfaEnabled(e.currentTarget.checked)}
                  color="teal"
                  size="md"
                />
              </Group>

              <Divider />

              <Group justify="space-between" align="flex-start">
                <div>
                  <Text size="sm" fw={500}>Session Timeout (minutes)</Text>
                  <Text size="xs" c="dimmed">Auto-logout after inactivity period</Text>
                </div>
                <Select
                  value={sessionTimeout}
                  onChange={(v) => setSessionTimeout(v || '15')}
                  data={[
                    { value: '5', label: '5 min' },
                    { value: '10', label: '10 min' },
                    { value: '15', label: '15 min (Recommended)' },
                    { value: '30', label: '30 min' },
                  ]}
                  style={{ width: 200 }}
                  size="sm"
                />
              </Group>

              <Divider />

              <Group justify="space-between" align="flex-start">
                <div>
                  <Text size="sm" fw={500}>Password Expiry (days)</Text>
                  <Text size="xs" c="dimmed">Force password change after set period</Text>
                </div>
                <Select
                  value={passwordExpiry}
                  onChange={(v) => setPasswordExpiry(v || '90')}
                  data={[
                    { value: '30', label: '30 days' },
                    { value: '60', label: '60 days' },
                    { value: '90', label: '90 days (Recommended)' },
                    { value: '180', label: '180 days' },
                  ]}
                  style={{ width: 200 }}
                  size="sm"
                />
              </Group>

              <Divider />

              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>IP Address Whitelisting</Text>
                  <Text size="xs" c="dimmed">Restrict access to approved IP ranges only</Text>
                </div>
                <Switch
                  checked={ipWhitelisting}
                  onChange={(e) => setIpWhitelisting(e.currentTarget.checked)}
                  color="teal"
                  size="md"
                />
              </Group>
            </Stack>
          </div>
        </Grid.Col>

        {/* Notifications & Alerts */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <div className="section-card">
            <div className="section-card-title">
              <IconAlertTriangle size={18} color="#F59E0B" />
              Security Alerts
              <Badge size="xs" variant="light" color="yellow" ml="auto">§ 164.308(a)(6)</Badge>
            </div>

            <Stack gap="lg">
              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Login Alerts</Text>
                  <Text size="xs" c="dimmed">Notify on login from new device or location</Text>
                </div>
                <Switch
                  checked={loginAlerts}
                  onChange={(e) => setLoginAlerts(e.currentTarget.checked)}
                  color="teal"
                  size="md"
                />
              </Group>

              <Divider />

              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Break Glass Access Alerts</Text>
                  <Text size="xs" c="dimmed">Notify admins when emergency access is used</Text>
                </div>
                <Switch
                  checked={breakGlassAlerts}
                  onChange={(e) => setBreakGlassAlerts(e.currentTarget.checked)}
                  color="teal"
                  size="md"
                />
              </Group>

              <Divider />

              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Failed Login Lockout</Text>
                  <Text size="xs" c="dimmed">Lock account after 5 failed attempts</Text>
                </div>
                <Badge color="green" variant="light" size="sm">Enabled</Badge>
              </Group>

              <Divider />

              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>PHI Export Notifications</Text>
                  <Text size="xs" c="dimmed">Alert when bulk PHI data is exported</Text>
                </div>
                <Badge color="green" variant="light" size="sm">Enabled</Badge>
              </Group>
            </Stack>
          </div>

          {/* Encryption Status */}
          <div className="section-card" style={{ marginTop: '1rem' }}>
            <div className="section-card-title">
              <IconLock size={18} color="#10B981" />
              Encryption Status
              <Badge size="xs" variant="light" color="green" ml="auto">§ 164.312(a)(2)(iv)</Badge>
            </div>

            <Stack gap="sm">
              <Group justify="space-between">
                <Text size="sm">Data at Rest</Text>
                <Group gap="xs">
                  <Code>AES-256-GCM</Code>
                  <ThemeIcon size="xs" color="green" variant="light" radius="xl"><IconCheck size={10} /></ThemeIcon>
                </Group>
              </Group>
              <Group justify="space-between">
                <Text size="sm">Data in Transit</Text>
                <Group gap="xs">
                  <Code>TLS 1.3</Code>
                  <ThemeIcon size="xs" color="green" variant="light" radius="xl"><IconCheck size={10} /></ThemeIcon>
                </Group>
              </Group>
              <Group justify="space-between">
                <Text size="sm">Key Management</Text>
                <Group gap="xs">
                  <Code>AWS KMS</Code>
                  <ThemeIcon size="xs" color="green" variant="light" radius="xl"><IconCheck size={10} /></ThemeIcon>
                </Group>
              </Group>
              <Group justify="space-between">
                <Text size="sm">Backup Encryption</Text>
                <Group gap="xs">
                  <Code>AES-256</Code>
                  <ThemeIcon size="xs" color="green" variant="light" radius="xl"><IconCheck size={10} /></ThemeIcon>
                </Group>
              </Group>
            </Stack>
          </div>
        </Grid.Col>
      </Grid>

      {/* Active Sessions */}
      <div className="section-card" style={{ marginTop: '1rem' }}>
        <div className="section-card-title">
          <IconDeviceDesktop size={18} color="#0066FF" />
          Active Sessions
          <Tooltip label="HIPAA requires tracking of all active sessions accessing ePHI" withArrow>
            <ThemeIcon size="sm" variant="light" color="blue" radius="xl" ml="xs">
              <IconInfoCircle size={14} />
            </ThemeIcon>
          </Tooltip>
          <Button
            size="xs"
            variant="light"
            color="red"
            ml="auto"
            leftSection={<IconLogout size={14} />}
          >
            Revoke All Other Sessions
          </Button>
        </div>

        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Device</Table.Th>
              <Table.Th>IP Address</Table.Th>
              <Table.Th>Location</Table.Th>
              <Table.Th>Last Active</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {MOCK_SESSIONS.map((session) => (
              <Table.Tr key={session.id}>
                <Table.Td>
                  <Group gap="xs">
                    <Text size="sm">{session.device}</Text>
                    {session.current && <Badge size="xs" color="blue" variant="filled">Current</Badge>}
                  </Group>
                </Table.Td>
                <Table.Td><Code>{session.ip}</Code></Table.Td>
                <Table.Td><Text size="sm">{session.location}</Text></Table.Td>
                <Table.Td><Text size="sm" c="dimmed">{session.lastActive}</Text></Table.Td>
                <Table.Td>
                  {!session.current && (
                    <Button size="xs" variant="subtle" color="red" leftSection={<IconLogout size={12} />}>
                      Revoke
                    </Button>
                  )}
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </div>

      {/* Save */}
      <Group justify="flex-end" mt="xl">
        <Button variant="default">Cancel</Button>
        <Button
          variant="gradient"
          gradient={{ from: '#0066FF', to: '#0047B3' }}
          leftSection={<IconShieldLock size={16} />}
        >
          Save Security Settings
        </Button>
      </Group>
    </div>
  );
}
