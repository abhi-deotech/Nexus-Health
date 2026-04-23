import { useEffect, useCallback } from 'react';
import { useMedplum } from '@medplum/react';
import { notifications } from '@mantine/notifications';
import { IconClockPause } from '@tabler/icons-react';

const TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes
const WARNING_MS = 2 * 60 * 1000;  // 2 minutes warning

export function SessionTimeout(): null {
  const medplum = useMedplum();

  const logout = useCallback(() => {
    medplum.signOut();
    notifications.show({
      title: 'Session Expired',
      message: 'You have been logged out due to inactivity for HIPAA compliance.',
      color: 'red',
      icon: <IconClockPause size={18} />,
      autoClose: false,
    });
  }, [medplum]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let warning: NodeJS.Timeout;

    const resetTimer = () => {
      clearTimeout(timeout);
      clearTimeout(warning);
      
      warning = setTimeout(() => {
        notifications.show({
          title: 'Inactivity Warning',
          message: 'Your session will expire in 2 minutes due to inactivity.',
          color: 'yellow',
          icon: <IconClockPause size={18} />,
        });
      }, TIMEOUT_MS - WARNING_MS);

      timeout = setTimeout(logout, TIMEOUT_MS);
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(name => document.addEventListener(name, resetTimer));
    
    resetTimer();

    return () => {
      events.forEach(name => document.removeEventListener(name, resetTimer));
      clearTimeout(timeout);
      clearTimeout(warning);
    };
  }, [logout]);

  return null;
}
