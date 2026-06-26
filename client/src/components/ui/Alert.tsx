import React from 'react';

type Props = {
  type?: 'error' | 'success' | 'info';
  message: string;
};

export default function Alert({ type = 'info', message }: Props) {
  return <div className={`alert alert-${type}`}>{message}</div>;
}
