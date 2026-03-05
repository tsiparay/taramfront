import React from 'react';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import { useNavigate, useParams } from 'react-router-dom';

import UserAlert from '../components/common/UserAlert';
import ArticleForm, { ArticleFormValues } from '../components/articles/ArticleForm';
import NotifyArticleCard from '../components/articles/NotifyArticleCard';
import { api, CreateArticleInput, UpdateArticleInput } from '../services/api';
import type { Article, Category, Network } from '../types/entities';

type Props = {
  mode: 'create' | 'edit';
  articleId?: number;
};

export default function ArticleEditor({ mode, articleId }: Props) {
  const navigate = useNavigate();
  const params = useParams();
  const routeArticleId = params.id ? Number(params.id) : undefined;
  const resolvedArticleId = typeof articleId === 'number' ? articleId : routeArticleId;

  const [article, setArticle] = React.useState<Article | undefined>(undefined);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [networks, setNetworks] = React.useState<Network[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    let mounted = true;
    setError(null);
    setLoading(true);

    const promises: Promise<unknown>[] = [
      api.listCategories().then((cats) => {
        if (!mounted) return;
        setCategories(cats);
      }),
      api.listNetworks().then((nets) => {
        if (!mounted) return;
        setNetworks(nets);
      }),
    ];

    if (mode === 'edit' && typeof resolvedArticleId === 'number' && Number.isFinite(resolvedArticleId)) {
      promises.push(
        api.getArticle(resolvedArticleId).then((a) => {
          if (!mounted) return;
          setArticle(a);
        })
      );
    } else {
      setArticle(undefined);
    }

    Promise.all(promises)
      .catch(() => {
        if (!mounted) return;
        setError('Impossible de charger les données de l\'éditeur.');
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [mode, resolvedArticleId]);

  const handleSubmit = async (values: ArticleFormValues) => {
    setError(null);

    if (values.networkId === '') {
      throw new Error('Invalid form');
    }

    if (mode === 'create') {
      const input: CreateArticleInput = {
        title: values.title,
        content: values.content,
        status: values.status,
        featured: values.featured,
        categoryIds: values.categoryIds,
        networkId: values.networkId,
      };

      await api.createArticle(input);
      return;
    }

    if (typeof resolvedArticleId !== 'number' || !Number.isFinite(resolvedArticleId)) {
      throw new Error('Missing articleId');
    }

    const input: UpdateArticleInput = {
      title: values.title,
      content: values.content,
      status: values.status,
      featured: values.featured,
      categoryIds: values.categoryIds,
      networkId: values.networkId,
    };

    await api.updateArticle(resolvedArticleId, input);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={2}>
        {error ? <UserAlert severity="error" message={error} /> : null}
        {loading ? <UserAlert severity="info" message="Chargement..." /> : null}
        <ArticleForm
          mode={mode}
          initialArticle={article}
          categories={categories}
          networks={networks}
          onCancel={() => navigate(-1)}
          onSubmit={handleSubmit}
        />

        {mode === 'edit' && typeof resolvedArticleId === 'number' && article ? (
          <NotifyArticleCard
            articleId={resolvedArticleId}
            defaultSubject={`Nouvel article: ${article.title}`}
          />
        ) : null}
      </Stack>
    </Container>
  );
}
