import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { polygonMumbai } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'ExamForge AI',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '',
  chains: [polygonMumbai],
  ssr: true,
});
