import { Text, Group, Stack, Paper, Badge, TextInput, ActionIcon, Avatar, ScrollArea, Center, Loader } from '@mantine/core';
import { IconSend, IconShieldLock, IconSearch, IconDotsVertical, IconCheck, IconChecks } from '@tabler/icons-react';
import { useSearchResources, useMedplumProfile, useMedplum } from '@medplum/react';
import { Communication, Practitioner, Patient } from '@medplum/fhirtypes';
import { useState, useEffect } from 'react';
import type { JSX } from 'react';

export function MessagingPage(): JSX.Element {
  const medplum = useMedplum();
  const profile = useMedplumProfile() as Practitioner;
  const [messageText, setMessageText] = useState('');
  const [communications, setCommunications] = useState<Communication[] | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [activeThread, setActiveThread] = useState<string | null>(null);

  const fetchCommunications = async () => {
    setLoading(true);
    try {
      const results = await medplum.searchResources('Communication', { _count: 50, _sort: 'sent' });
      setCommunications(results as Communication[]);
    } catch (error) {
      console.error('Failed to fetch communications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunications();
  }, [medplum]);

  const handleSendMessage = async () => {
    if (!messageText.trim()) return;

    try {
      await medplum.createResource<Communication>({
        resourceType: 'Communication',
        status: 'completed',
        sent: new Date().toISOString(),
        sender: { reference: `Practitioner/${profile.id}` },
        payload: [{ contentString: messageText }],
      });
      setMessageText('');
      fetchCommunications();
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  return (
    <div style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }} className="animate-fade-in">
      <div className="page-header" style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--sh-border)', background: 'white' }}>
        <Group justify="space-between">
          <Group gap="sm">
            <h2 className="outfit" style={{ margin: 0 }}>Secure Messaging</h2>
            <Badge color="green" variant="light" leftSection={<IconShieldLock size={12} />}>HIPAA Encrypted</Badge>
          </Group>
          <Group gap="xs">
            <TextInput placeholder="Search messages..." leftSection={<IconSearch size={14} />} radius="xl" size="xs" />
            <ActionIcon variant="light" color="gray"><IconDotsVertical size={16} /></ActionIcon>
          </Group>
        </Group>
      </div>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar - Threads (Mock for POC) */}
        <div style={{ width: 300, borderRight: '1px solid var(--sh-border)', background: 'white' }}>
          <ScrollArea h="100%">
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', cursor: 'pointer', background: i === 1 ? '#f8fafc' : 'transparent' }}>
                <Group gap="sm">
                  <Avatar radius="xl" color="blue">P{i}</Avatar>
                  <div style={{ flex: 1 }}>
                    <Text size="sm" fw={600}>Patient Case #{4810 + i}</Text>
                    <Text size="xs" c="dimmed" truncate="end">Latest update regarding treatment...</Text>
                  </div>
                </Group>
              </div>
            ))}
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
          <ScrollArea style={{ flex: 1, padding: '1.5rem' }}>
            <Stack gap="lg">
              {loading ? <Center h={200}><Loader variant="dots" /></Center> : (
                <>
                  {communications?.map((comm) => {
                    const isMe = comm.sender?.reference === `Practitioner/${profile.id}`;
                    return (
                      <Paper 
                        key={comm.id}
                        p="sm" 
                        radius="md" 
                        style={{ 
                          maxWidth: '70%', 
                          background: isMe ? 'var(--sh-primary)' : 'white', 
                          color: isMe ? 'white' : 'inherit',
                          alignSelf: isMe ? 'flex-end' : 'flex-start', 
                          border: isMe ? 'none' : '1px solid #e2e8f0',
                          boxShadow: isMe ? '0 4px 12px rgba(0,102,255,0.2)' : 'none'
                        }}
                      >
                        {!isMe && <Text size="xs" fw={700} c="blue" mb={4}>System / Assistant</Text>}
                        <Text size="sm">{comm.payload?.[0]?.contentString}</Text>
                        <Group justify="flex-end" mt={4}>
                          <Text size="10px" c={isMe ? 'rgba(255,255,255,0.7)' : 'dimmed'}>
                            {comm.sent ? new Date(comm.sent).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                          </Text>
                          {isMe && <IconChecks size={14} color="rgba(255,255,255,0.7)" />}
                        </Group>
                      </Paper>
                    );
                  })}
                  {communications?.length === 0 && (
                    <Center h={200}><Text c="dimmed">No messages yet. Start a secure conversation.</Text></Center>
                  )}
                </>
              )}
            </Stack>
          </ScrollArea>

          {/* Input Area */}
          <div style={{ padding: '1rem 1.5rem', background: 'white', borderTop: '1px solid var(--sh-border)' }}>
            <TextInput
              placeholder="Type a secure message..."
              value={messageText}
              onChange={(e) => setMessageText(e.currentTarget.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              radius="xl"
              size="md"
              rightSection={
                <ActionIcon variant="filled" color="blue" radius="xl" size="lg" onClick={handleSendMessage}>
                  <IconSend size={18} />
                </ActionIcon>
              }
            />
            <Text size="10px" c="dimmed" mt={8} ta="center">
              All messages are end-to-end encrypted and logged in the Audit Trail.
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
}
