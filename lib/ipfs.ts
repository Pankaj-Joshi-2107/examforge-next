// IPFS metadata helpers for certificate JSON/PDF storage on Pinata

const GATEWAY = process.env.NEXT_PUBLIC_PINATA_GATEWAY || 'https://gateway.pinata.cloud';

export interface CertificateMetadata {
  name: string;
  description: string;
  image: string;
  attributes: Array<{
    trait_type: string;
    value: string | number;
  }>;
}

export function buildCertificateMetadata(params: {
  studentName: string;
  examName: string;
  score: number;
  passingMarks: number;
  date: string;
  ipfsPdfHash?: string;
}): CertificateMetadata {
  return {
    name: `${params.examName} — Certificate of Completion`,
    description: `This certificate verifies that ${params.studentName} successfully passed the ${params.examName} examination on ${params.date}. No marks are revealed — only pass/fail status is attested on-chain.`,
    image: params.ipfsPdfHash ? `${GATEWAY}/ipfs/${params.ipfsPdfHash}` : '',
    attributes: [
      { trait_type: 'Student Name', value: params.studentName },
      { trait_type: 'Exam', value: params.examName },
      { trait_type: 'Passing Marks', value: params.passingMarks },
      { trait_type: 'Date', value: params.date },
      { trait_type: 'Score Revealed', value: 'false' },
    ],
  };
}

export function buildCertificatePdfHtml(params: {
  studentName: string;
  examName: string;
  date: string;
  tokenId: number;
  verifyUrl: string;
}): string {
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
  body { font-family: 'Inter', sans-serif; margin: 0; padding: 40px; background: #0a0e1a; color: #f1f5f9; }
  .cert { max-width: 700px; margin: 0 auto; border: 2px solid rgba(59,130,246,0.3); border-radius: 20px; padding: 48px; text-align: center; background: rgba(17,24,39,0.8); }
  h1 { font-size: 28px; margin-bottom: 8px; background: linear-gradient(135deg,#93c5fd,#67e8f9,#a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .badge { display: inline-block; padding: 6px 16px; border-radius: 100px; background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.2); color: #10b981; font-size: 12px; font-weight: 600; margin: 16px 0; }
  p { color: #94a3b8; font-size: 14px; line-height: 1.6; }
  .verify { margin-top: 24px; padding: 12px 24px; background: #3b82f6; color: #fff; border-radius: 12px; text-decoration: none; display: inline-block; font-weight: 600; }
  .footer { margin-top: 32px; font-size: 11px; color: #475569; }
</style></head><body>
<div class="cert">
  <div class="badge"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" style="display:inline;margin-right:6px"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> ZKP Verified</div>
  <h1>${params.examName}</h1>
  <p>This certifies that <strong style="color:#f1f5f9">${params.studentName}</strong> has successfully passed the examination.</p>
  <p>Issued: ${params.date} &middot; Token ID: #${params.tokenId}</p>
  <a class="verify" href="${params.verifyUrl}">Verify on Blockchain</a>
  <p class="footer">ExamForge AI &middot; Zero-Trust Examination Architecture &middot; No marks revealed — only pass/fail attested on-chain</p>
</div></body></html>`;
}
