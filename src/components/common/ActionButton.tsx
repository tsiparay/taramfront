import React from 'react';
import Button, { ButtonProps } from '@mui/material/Button';

type Props = ButtonProps & {
  label: string;
};

export default function ActionButton({ label, ...props }: Props) {
  return (
    <Button variant="contained" color="primary" {...props}>
      {label}
    </Button>
  );
}
