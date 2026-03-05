import React from 'react';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import DataTable, { Column } from '../components/common/DataTable';

type Row = {
  id: number;
  title: string;
  status: string;
};

const columns: Column<Row>[] = [
  { key: 'id', header: 'ID', render: (r) => r.id },
  { key: 'title', header: 'Titre', render: (r) => r.title },
  { key: 'status', header: 'Status', render: (r) => r.status },
];

export default function ArticlesList() {
  const rows: Row[] = [];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <Typography variant="h5">Articles</Typography>
        <DataTable columns={columns} rows={rows} />
      </Stack>
    </Container>
  );
}
