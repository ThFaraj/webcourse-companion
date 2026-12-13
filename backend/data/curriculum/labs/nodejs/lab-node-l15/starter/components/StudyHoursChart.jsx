// components/StudyHoursChart.jsx — FR8: study hours per subject (react-chartjs-2)
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

// TODO 8: register the six Chart.js pieces this bar chart needs, ONCE, here at the top level:
//         ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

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

// Static data for now — one value per label
const studyData = {
  labels: ['WEB 101', 'SWE 321', 'CS 401', 'MATH 201', 'ENGL 101'],
  datasets: [{ label: 'Study Hours per Week', data: [12, 8, 10, 6, 4], backgroundColor: 'rgba(54, 162, 235, 0.7)' }],
};

// TODO 9: replace the static data with live data:
//   - const { authFetch } = useAuth();  const [chartData, setChartData] = useState(null);
//   - in useEffect: authFetch('/api/schedule/hours') → records = await res.json()
//   - setChartData({ labels: records.map((r) => r.subject), datasets: [{ ..., data: records.map((r) => r.hours) }] })
//   - while chartData is null, return <p>Loading chart...</p>
export default function StudyHoursChart() {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <Bar data={studyData} options={options} />
    </div>
  );
}
