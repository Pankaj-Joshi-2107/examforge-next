import axios from 'axios';

const PINATA_API_URL = 'https://api.pinata.cloud';
const GATEWAY = process.env.PINATA_GATEWAY || 'https://gateway.pinata.cloud';

interface PinataResponse {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
}

export async function pinJSONToIPFS(json: Record<string, unknown>): Promise<string> {
  const { data } = await axios.post<PinataResponse>(
    `${PINATA_API_URL}/pinning/pinJSONToIPFS`,
    json,
    {
      headers: {
        'Content-Type': 'application/json',
        pinata_api_key: process.env.PINATA_API_KEY!,
        pinata_secret_api_key: process.env.PINATA_SECRET_KEY!,
      },
    },
  );
  return data.IpfsHash;
}

export async function pinFileToIPFS(file: File): Promise<string> {
  const form = new FormData();
  form.append('file', file);
  const { data } = await axios.post<PinataResponse>(
    `${PINATA_API_URL}/pinning/pinFileToIPFS`,
    form,
    {
      maxBodyLength: Infinity,
      headers: {
        pinata_api_key: process.env.PINATA_API_KEY!,
        pinata_secret_api_key: process.env.PINATA_SECRET_KEY!,
      },
    },
  );
  return data.IpfsHash;
}

export function getIPFSUrl(hash: string): string {
  return `${GATEWAY}/ipfs/${hash}`;
}
