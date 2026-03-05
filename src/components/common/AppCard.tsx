import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

type Props = {
  title?: string;
  children: React.ReactNode;
};

export default function AppCard({ title, children }: Props) {
  return (
    <Card>
      <CardContent>
        {title ? (
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
        ) : null}
        {children}
      </CardContent>
    </Card>
  );
}
