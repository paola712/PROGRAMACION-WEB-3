import 'chart.js/auto';
import { Bar, Doughnut } from 'react-chartjs-2';

const COLORS = ['#0a2a5e', '#1558b0', '#4f8fd9', '#8fb8ea', '#c3d9f5', '#6c7a93'];

// Gráfico estadístico: data = { etiqueta: valor }
export default function ChartCard({ title, data, type = 'bar' }) {
  const labels = Object.keys(data);
  const ds = { labels, datasets: [{ label: title, data: Object.values(data), backgroundColor: COLORS }] };
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h6 className="text-primary fw-bold">{title}</h6>
        {type === 'bar' ? <Bar data={ds} options={{ plugins: { legend: { display: false } } }} /> : <Doughnut data={ds} />}
      </div>
    </div>
  );
}
