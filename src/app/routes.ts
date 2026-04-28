import { createBrowserRouter } from 'react-router';
import { RootLayout } from './RootLayout';

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      {
        index: true,
        lazy: () =>
          import('./pages/CandidatesQueue').then((m) => ({ Component: m.CandidatesQueue })),
      },
      {
        path: 'home',
        lazy: () => import('./pages/EAHome').then((m) => ({ Component: m.EAHome })),
      },
      {
        path: 'candidate/:candidateId',
        lazy: () =>
          import('./pages/CandidateReview').then((m) => ({ Component: m.CandidateReview })),
      },
    ],
  },
]);
