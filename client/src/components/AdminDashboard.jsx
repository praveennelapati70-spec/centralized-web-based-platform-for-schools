import React from 'react';
import { BarChart3, Download, FileText, Users } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const AdminDashboard = () => {
    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Activity Submissions',
            data: [12, 19, 3, 5, 2, 3],
            backgroundColor: 'rgba(59, 130, 246, 0.5)',
            borderColor: 'rgb(59, 130, 246)',
            borderWidth: 1
        }]
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Institutional Analytics</h2>
                <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium shadow-md shadow-green-200">
                    <Download size={16} className="mr-2" />
                    Export NAAC Report
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                            <Users size={20} />
                        </div>
                        <span className="text-sm font-medium text-green-500">+12%</span>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-800">2,543</h3>
                    <p className="text-gray-500">Active Students</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-full">
                            <FileText size={20} />
                        </div>
                        <span className="text-sm font-medium text-green-500">+5%</span>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-800">15.2k</h3>
                    <p className="text-gray-500">Verified Records</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
                            <BarChart3 size={20} />
                        </div>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-800">98%</h3>
                    <p className="text-gray-500">Compliance Rate</p>
                </div>
            </div>

            {/* Main Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-6">Activity Trends (Semester 2)</h3>
                <div className="h-80">
                    <Bar data={chartData} options={{ maintainAspectRatio: false }} />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
