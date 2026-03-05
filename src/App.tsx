import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { Link, Route, Routes } from 'react-router-dom';

import ArticlesList from './pages/ArticlesList';
import ArticleEditor from './pages/ArticleEditor';
import CategoriesList from './pages/CategoriesList';
import Dashboard from './pages/Dashboard';
import ImportArticles from './pages/ImportArticles';
import NetworksList from './pages/NetworksList';
import NotificationsList from './pages/NotificationsList';

function App() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f6f7fb' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Taram
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button color="inherit" component={Link} to="/">
              Dashboard
            </Button>
            <Button color="inherit" component={Link} to="/articles">
              Articles
            </Button>
            <Button color="inherit" component={Link} to="/import/articles">
              Import
            </Button>
            <Button color="inherit" component={Link} to="/categories">
              Categories
            </Button>
            <Button color="inherit" component={Link} to="/networks">
              Networks
            </Button>
            <Button color="inherit" component={Link} to="/notifications">
              Notifications
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/articles" element={<ArticlesList />} />
          <Route path="/articles/new" element={<ArticleEditor mode="create" />} />
          <Route
            path="/articles/:id/edit"
            element={<ArticleEditor mode="edit" />}
          />
          <Route path="/categories" element={<CategoriesList />} />
          <Route path="/import/articles" element={<ImportArticles />} />
          <Route path="/networks" element={<NetworksList />} />
          <Route path="/notifications" element={<NotificationsList />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;
