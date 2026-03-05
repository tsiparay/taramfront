import React from 'react';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import AppCard from '../components/common/AppCard';
import DataTable, { Column } from '../components/common/DataTable';
import UserAlert from '../components/common/UserAlert';
import { api } from '../services/api';
import type { Article } from '../types/entities';
import { Status } from '../types/entities';

export default function Dashboard() {
  const [articles, setArticles] = React.useState<Article[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let mounted = true;

    api
      .listArticles({ sort: 'publishedAt', order: 'desc', page: 1, pageSize: 5 })
      .then((data) => {
        if (!mounted) return;
        setArticles(data.items);
      })
      .catch(() => {
        if (!mounted) return;
        setError("Impossible de charger les articles.");
      });

    return () => {
      mounted = false;
    };
  }, []);

  const columns: Column<Article>[] = [
    { key: 'id', header: 'ID', render: (a) => a.id },
    { key: 'title', header: 'Titre', render: (a) => a.title },
    {
      key: 'status',
      header: 'Status',
      render: (a) => (a.status === Status.PUBLISHED ? 'published' : 'draft'),
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={2}>
        <AppCard title="Dashboard">
          <Stack spacing={2}>
            <Typography variant="subtitle1">Derniers articles</Typography>
            {error ? <UserAlert severity="error" message={error} /> : null}
            <DataTable columns={columns} rows={articles} />
          </Stack>
        </AppCard>
      </Stack>
    </Container>
  );
}
