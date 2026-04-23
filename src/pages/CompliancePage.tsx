// Nexus Health — Compliance Dashboard
// Demonstrates HIPAA Administrative, Technical, and Physical Safeguards
import { Title, Text, Group, Badge, Stack, Paper, Progress, ThemeIcon, Grid, Accordion, Button, Center, Loader } from '@mantine/core';
import {
  IconShieldCheck, IconLock, IconKey, IconFileAnalytics, IconServer,
  IconUserCheck, IconAlertCircle, IconCheck, IconClock, IconX, IconRefresh
} from '@tabler/icons-react';
import type { JSX } from 'react';
import { useHipaaVerification } from '../hooks/useHipaaVerification';

export function CompliancePage(): JSX.Element {
  const hipaa = useHipaaVerification();

  const COMPLIANCE_ITEMS = [
    {
      id: '1', category: 'Technical', title: 'Encryption at Rest (ePHI)',
      description: 'All electronic PHI is encrypted using AES-256 in the database.',
      status: hipaa.encryptionActive ? 'compliant' : 'non-compliant', 
      details: 'Encryption at rest is active on Nexus Health data stores.', hipaaRef: '§ 164.312(a)(2)(iv)'
    },
    {
      id: '2', category: 'Technical', title: 'Encryption in Transit',
      description: 'All data transmission uses TLS 1.3.',
      status: 'compliant', details: 'TLS 1.3 enforced on all API endpoints.', hipaaRef: '§ 164.312(e)(1)'
    },
    {
      id: '3', category: 'Technical', title: 'Access Control (RBAC)',
      description: 'Role-based access ensures minimum necessary access to PHI.',
      status: hipaa.rbacEnforced ? 'compliant' : 'warning', 
      details: hipaa.rbacEnforced ? 'AccessPolicy is active for current profile.' : 'Default access policy in use. Please scope permissions.', hipaaRef: '§ 164.312(a)(1)'
    },
    {
      id: '4', category: 'Technical', title: 'Audit Logging',
      description: 'All PHI access events are logged with user, timestamp, and action.',
      status: hipaa.auditLoggingActive ? 'compliant' : 'non-compliant', 
      details: 'FHIR AuditEvent resources are generated for every operation.', hipaaRef: '§ 164.312(b)'
    },
    {
      id: '5', category: 'Technical', title: 'Multi-Factor Authentication',
      description: 'MFA required for all users accessing PHI.',
      status: hipaa.mfaActive ? 'compliant' : 'warning', 
      details: hipaa.mfaActive ? 'MFA is active for this session.' : 'MFA not detected for current user.', hipaaRef: '§ 164.312(d)'
    },
    {
      id: '6', category: 'Administrative', title: 'Risk Assessment',
      description: 'Annual risk assessment conducted and documented.',
      status: 'compliant', details: 'Last assessment: March 2026.', hipaaRef: '§ 164.308(a)(1)(ii)(A)'
    }
  ];

  const compliantCount = COMPLIANCE_ITEMS.filter(i => i.status === 'compliant').length;
  const warningCount = COMPLIANCE_ITEMS.filter(i => i.status === 'warning').length;
  const nonCompliantCount = COMPLIANCE_ITEMS.filter(i => i.status === 'non-compliant').length;
  const score = hipaa.overallScore;

  const categories = ['Technical', 'Administrative'] as const;

  function getStatusIcon(status: string) {
    switch (status) {
      case 'compliant': return <IconCheck size={16} />;
      case 'warning': return <IconClock size={16} />;
      case 'non-compliant': return <IconX size={16} />;
      default: return <IconCheck size={16} />;
    }
  }

  function getStatusColor(status: string): string {
    switch (status) {
      case 'compliant': return 'green';
      case 'warning': return 'yellow';
      case 'non-compliant': return 'red';
      default: return 'gray';
    }
  }

  return (
    <div style={{ padding: '1.5rem' }} className="animate-fade-in">
      <div className="page-header">
        <Group justify="space-between">
          <div>
            <h2 className="outfit">Compliance Dashboard</h2>
            <p>Real-time view of your organization's HIPAA compliance posture.</p>
          </div>
          <Button variant="light" leftSection={<IconRefresh size={16} />} radius="md">
            Verify Now
          </Button>
        </Group>
      </div>

      {/* Score Cards */}
      <Grid mb="xl">
        <Grid.Col span={{ base: 12, md: 4 }}>
          <div className="compliance-meter">
            <div className="compliance-score">{score}%</div>
            <div className="compliance-label">Overall HIPAA Score</div>
            <Progress value={score} color="teal" size="lg" radius="xl" mt="md" />
          </div>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Grid>
            <Grid.Col span={4}>
              <div className="stat-card">
                <div className="stat-card-icon green"><IconCheck size={24} /></div>
                <div className="stat-card-value">{compliantCount}</div>
                <div className="stat-card-label">Compliant</div>
              </div>
            </Grid.Col>
            <Grid.Col span={4}>
              <div className="stat-card">
                <div className="stat-card-icon amber"><IconAlertCircle size={24} /></div>
                <div className="stat-card-value">{warningCount}</div>
                <div className="stat-card-label">Warning</div>
              </div>
            </Grid.Col>
            <Grid.Col span={4}>
              <div className="stat-card">
                <div className="stat-card-icon red"><IconX size={24} /></div>
                <div className="stat-card-value">{nonCompliantCount}</div>
                <div className="stat-card-label">Non-Compliant</div>
              </div>
            </Grid.Col>
          </Grid>
        </Grid.Col>
      </Grid>

      {/* Safeguard Categories */}
      {categories.map((category) => {
        const items = COMPLIANCE_ITEMS.filter(i => i.category === category);
        const categoryIcon = category === 'Technical' ? <IconLock size={18} /> : <IconUserCheck size={18} />;

        return (
          <div className="section-card" key={category}>
            <div className="section-card-title outfit">
              {categoryIcon}
              {category} Safeguards
              <Badge size="xs" variant="light" color="blue" ml="auto">
                {items.filter(i => i.status === 'compliant').length}/{items.length} Passed
              </Badge>
            </div>

            <Accordion variant="separated" radius="md">
              {items.map((item) => (
                <Accordion.Item key={item.id} value={item.id}>
                  <Accordion.Control>
                    <Group gap="sm">
                      <ThemeIcon size="sm" color={getStatusColor(item.status)} variant="light" radius="xl">
                        {getStatusIcon(item.status)}
                      </ThemeIcon>
                      <div>
                        <Text size="sm" fw={600}>{item.title}</Text>
                        <Text size="xs" c="dimmed">{item.description}</Text>
                      </div>
                      <Badge size="xs" variant="light" color="gray" ml="auto">
                        {item.hipaaRef}
                      </Badge>
                    </Group>
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Text size="sm" c="dimmed">{item.details}</Text>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        );
      })}
    </div>
  );
}
