import React from 'react';
import Alert, { AlertColor } from '@mui/material/Alert';

type Props = {
  severity?: AlertColor;
  message: string;
};

export default function UserAlert({ severity = 'info', message }: Props) {
  return <Alert severity={severity}>{message}</Alert>;
}
