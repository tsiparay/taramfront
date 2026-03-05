import React from 'react';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';

import AppCard from '../components/common/AppCard';

export default function Dashboard() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <AppCard title="Dashboard">Contenu à venir</AppCard>
      </Stack>
    </Container>
  );
}
