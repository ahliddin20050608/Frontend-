import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import api from '../api/axiosConfig'; // Siz yaratgan axios konfiguratsiyasi
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

// ChartJS modullarini ro'yxatdan o'tkazish
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Analytics = () => {
    const [chartData, setChartData] = useState(null);

    // 1. Ma'lumotlarni yuklab oluvchi funksiya
    const fetchAnalytics = async () => {
        try {
            const response = await api.get('/analytics/overview/');
            setChartData({
                labels: response.data.labels,
                datasets: [{
                    label: 'Baholar',
                    data: response.data.data,
                    backgroundColor: 'rgba(75, 192, 192, 0.6)',
                }]
            });
        } catch (error) {
            console.error("Analitika yuklashda xatolik:", error);
        }
    };

    // 2. Komponent yuklanganda funksiyani chaqirish
    useEffect(() => {
        fetchAnalytics();
    }, []);

    if (!chartData) return <div>Yuklanmoqda...</div>;

    return (
        <div className="w-full max-w-2xl mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-5">Talaba natijalari</h2>
            <Bar data={chartData} />
        </div>
    );
};

export default Analytics;