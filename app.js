// Chart.js defaults
Chart.defaults.color = '#71717a';
Chart.defaults.borderColor = '#2a2a32';
Chart.defaults.font.family = "'DM Sans', sans-serif";

// Sparkline data for stat cards
const sparklineData = {
  revenue: [30, 45, 35, 50, 49, 60, 70, 65, 75, 80, 78, 85],
  users: [100, 120, 115, 130, 125, 140, 150, 145, 160, 155, 165, 170],
  conversion: [2.8, 3.0, 2.9, 3.2, 3.1, 3.4, 3.3, 3.2, 3.5, 3.4, 3.24, 3.2],
  orders: [80, 95, 90, 110, 105, 120, 130, 125, 140, 135, 145, 150]
};

function drawSparkline(canvasId, data, color = '#6366f1') {
  const container = document.getElementById(canvasId);
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.width = container.offsetWidth;
  canvas.height = 40;
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const padding = 4;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = (width - padding * 2) / (data.length - 1);

  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  data.forEach((val, i) => {
    const x = padding + i * step;
    const y = height - padding - ((val - min) / range) * (height - padding * 2);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.stroke();
}

// Main revenue chart
const revenueCtx = document.getElementById('revenueChart');
if (revenueCtx) {
  new Chart(revenueCtx, {
    type: 'line',
    data: {
      labels: ['Jan 16', 'Jan 18', 'Jan 20', 'Jan 22', 'Jan 24', 'Jan 26', 'Jan 28'],
      datasets: [{
        label: 'Revenue',
        data: [3200, 4100, 3800, 5200, 4800, 6100, 5900],
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          grid: { display: false }
        },
        y: {
          grid: { color: 'rgba(42, 42, 50, 0.5)' },
          beginAtZero: true
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    }
  });
}

// Traffic sources donut chart
const trafficCtx = document.getElementById('trafficChart');
if (trafficCtx) {
  new Chart(trafficCtx, {
    type: 'doughnut',
    data: {
      labels: ['Direct', 'Organic Search', 'Social', 'Referral', 'Email'],
      datasets: [{
        data: [35, 28, 18, 12, 7],
        backgroundColor: [
          '#6366f1',
          '#22c55e',
          '#3b82f6',
          '#f59e0b',
          '#ec4899'
        ],
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            padding: 16,
            usePointStyle: true
          }
        }
      }
    }
  });
}

// Draw sparklines after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  drawSparkline('chart-revenue', sparklineData.revenue, '#6366f1');
  drawSparkline('chart-users', sparklineData.users, '#22c55e');
  drawSparkline('chart-conversion', sparklineData.conversion, '#f59e0b');
  drawSparkline('chart-orders', sparklineData.orders, '#ec4899');
});
