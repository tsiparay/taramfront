import React from 'react';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import UserAlert from '../components/common/UserAlert';

export default function NotificationsList() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <Typography variant="h5">Notifications</Typography>
        <UserAlert message="Aucune notification pour le moment." />
      </Stack>
    </Container>
  );
}
