// components/StudyHoursChart.jsx — FR8: study hours per subject (react-chartjs-2)
import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { useAuth } from '../context/AuthContext';

// Register only the pieces this chart uses (tree-shaking), once
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const options = {
  responsive: true,
  plugins: {
    legend: { position: 'top' },
    title: { display: true, text: 'Study Hours per Subject (FR8)' },
  },
  scales: {
    y: { beginAtZero: true, title: { display: true, text: 'Hours / Week' } },
    x: { title: { display: true, text: 'Subject' } },
  },
};

export default function StudyHoursChart() {
  const { authFetch } = useAuth();
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await authFetch('/api/schedule/hours');
      if (!res) return;
      const records = await res.json(); // [{ subject: 'WEB 101', hours: 12 }, ...]
      // Transform the API array into the Chart.js shape
      setChartData({
        labels: records.map((r) => r.subject),
        datasets: [
          {
            label: 'Study Hours / Week',
            data: records.map((r) => r.hours),
            backgroundColor: 'rgba(54, 162, 235, 0.7)',
          },
        ],
      });
    };
    load();
  }, []);

  if (!chartData) return <p>Loading chart...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
