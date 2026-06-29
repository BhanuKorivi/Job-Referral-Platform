document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  renderAnalytics();
});

function renderAnalytics() {
  const bar = document.getElementById('barChart');
  const pie = document.getElementById('pieChart');
  if (!bar || !pie) return;

  const ctxBar = bar.getContext('2d');
  const ctxPie = pie.getContext('2d');

  ctxBar.clearRect(0, 0, bar.width, bar.height);
  ctxPie.clearRect(0, 0, pie.width, pie.height);

  const barData = [12, 18, 14, 22, 20, 17];
  const pieData = [44, 28, 18, 10];
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  drawBarChart(ctxBar, labels, barData);
  drawPieChart(ctxPie, pieData);
}

function drawBarChart(ctx, labels, values) {
  const width = ctx.canvas.width = ctx.canvas.clientWidth;
  const height = ctx.canvas.height = 220;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, width, height);
  const max = Math.max(...values);
  const barWidth = width / (values.length * 2);
  values.forEach((value, index) => {
    const x = index * (barWidth * 2) + 20;
    const barHeight = (value / max) * 140;
    ctx.fillStyle = index % 2 === 0 ? '#2563eb' : '#6366f1';
    ctx.fillRect(x, height - barHeight - 20, barWidth, barHeight);
    ctx.fillStyle = '#334155';
    ctx.font = '12px Poppins';
    ctx.fillText(labels[index], x, height - 4);
  });
}

function drawPieChart(ctx, values) {
  const width = ctx.canvas.width = ctx.canvas.clientWidth;
  const height = ctx.canvas.height = 220;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 20;
  const colors = ['#2563eb', '#10b981', '#f59e0b', '#ef4444'];
  let start = -Math.PI / 2;
  values.forEach((value, index) => {
    const slice = (value / values.reduce((sum, item) => sum + item, 0)) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = colors[index];
    ctx.fill();
    start += slice;
  });
}
