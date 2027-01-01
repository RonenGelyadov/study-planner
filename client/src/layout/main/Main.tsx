import { Box } from '@mui/material';
import type { ReactNode } from 'react';

const Main = ({ children }: { children: ReactNode }) => {
  return <Box component="main">{children}</Box>;
};

export default Main;
