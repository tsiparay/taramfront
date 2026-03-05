import React from 'react';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import DataTable, { Column } from '../components/common/DataTable';

type Row = {
  id: number;
  name: string;
};

const columns: Column<Row>[] = [
  { key: 'id', header: 'ID', render: (r) => r.id },
  { key: 'name', header: 'Nom', render: (r) => r.name },
];

export default function CategoriesList() {
  const rows: Row[] = [];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <Typography variant="h5">Categories</Typography>
        <DataTable columns={columns} rows={rows} />
      </Stack>
    </Container>
  );
}
