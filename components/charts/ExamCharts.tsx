'use client';

import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

/* ── Doughnut: Rural vs Urban Access ── */
export function DoughnutChart() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Urban Access', 'Rural Access'],
        datasets: [{
          data: [72, 28],
          backgroundColor: ['#3b82f6', '#10b981'],
          borderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: { position: 'bottom', labels: { color: '#94a3b8', font: { family: 'Inter' }, padding: 16 } },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return (
    <div className="relative h-[280px] flex items-center justify-center">
      <canvas ref={ref} />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="text-2xl font-extrabold text-white">72/28</div>
          <div className="text-[10px] text-slate-500">Urban / Rural</div>
        </div>
      </div>
    </div>
  );
}

/* ── Line: Leak Incidents 2005–2026 ── */
export function LineChart() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const gradient = ctx.createLinearGradient(0, 0, 0, 280);
    gradient.addColorStop(0, 'rgba(59,130,246,0.25)');
    gradient.addColorStop(1, 'rgba(59,130,246,0)');
    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['2005', '2008', '2011', '2014', '2017', '2020', '2023', '2026'],
        datasets: [{
          label: 'Leak Incidents',
          data: [32, 28, 45, 63, 89, 142, 186, 220],
          borderColor: '#3b82f6',
          backgroundColor: gradient,
          fill: true,
          tension: 0.3,
          pointBackgroundColor: '#3b82f6',
          pointBorderColor: '#0a0e1a',
          pointBorderWidth: 2,
          pointRadius: 4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: '#94a3b8', font: { family: 'Inter' } } },
        },
        scales: {
          x: { ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } }, grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return (
    <div className="h-[280px]">
      <canvas ref={ref} />
    </div>
  );
}

/* ── Bar: Feature Impact Metrics ── */
export function BarChart() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Variant Generation', 'Fairness Analysis', 'ZKP Verification', 'Blockchain Storage', 'AI Grading'],
        datasets: [{
          label: 'Impact Score',
          data: [98, 94, 96, 88, 92],
          backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#06b6d4'],
          borderRadius: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: '#94a3b8', font: { family: 'Inter' } } },
        },
        scales: {
          x: { ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } }, grid: { display: false } },
          y: { ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } }, grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true, max: 100 },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return (
    <div className="h-[280px]">
      <canvas ref={ref} />
    </div>
  );
}
