import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

import ArticlesList from './pages/ArticlesList';
import CategoriesList from './pages/CategoriesList';
import Dashboard from './pages/Dashboard';
import NotificationsList from './pages/NotificationsList';

type Page = 'dashboard' | 'articles' | 'categories' | 'notifications';

function App() {
  const [page, setPage] = React.useState<Page>('dashboard');

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f6f7fb' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Taram
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button color="inherit" onClick={() => setPage('dashboard')}>
              Dashboard
            </Button>
            <Button color="inherit" onClick={() => setPage('articles')}>
              Articles
            </Button>
            <Button color="inherit" onClick={() => setPage('categories')}>
              Categories
            </Button>
            <Button color="inherit" onClick={() => setPage('notifications')}>
              Notifications
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        {page === 'dashboard' ? <Dashboard /> : null}
        {page === 'articles' ? <ArticlesList /> : null}
        {page === 'categories' ? <CategoriesList /> : null}
        {page === 'notifications' ? <NotificationsList /> : null}
      </Container>
    </Box>
  );
}

export default App;
