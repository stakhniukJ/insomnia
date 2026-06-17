import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';

// Single shared QueryClient instance for all database queries.
// Set default options for local db queries to never refetch or retry, and consider data always fresh (staleTime: Infinity).
export const dbQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: false,
    },
  },
});

export const InsomniaTanstackQueryClientContext = ({ children }: PropsWithChildren) => {
  return <QueryClientProvider client={dbQueryClient}>{children}</QueryClientProvider>;
};
