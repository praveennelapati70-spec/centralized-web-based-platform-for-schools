import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, CheckCircle, Clock, Bell, User } from 'lucide-react';

const Dashboard = () => {
    const [activities, setActivities] = useState([]);
    const [profile, setProfile] = useState({});
    const [notifications, setNotifications] = useState([]);

    // Safely get user
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('user') || '{}');
        } catch (e) {
            console.error("Auth Error", e);
            return {};
        }
    });

    useEffect(() => {
        const loadData = async () => {
            // Only fetch if we have a user, to avoid 401 loops
            if (!user.email) return;

            try {
                const actRes = await fetch('/api/activities');
                if (actRes.ok) setActivities(await actRes.json());

                const profRes = await fetch('/api/profile');
                if (profRes.ok) setProfile(await profRes.json());

                const notifRes = await fetch('/api/profile/notifications');
                if (notifRes.ok) {
                    const data = await notifRes.json();
                    setNotifications(Array.isArray(data) ? data : []);
                }
            } catch (e) {
                console.error("Dashboard load failed", e);
                setNotifications([]); // Fallback
            }
        };
        loadData();
    }, [user.email]); // Dependency on user.email is safe

    if (!user || !user.email) {
        return (
            <div className="p-10 flex flex-col items-center justify-center space-y-4">
                <div className="text-xl font-bold text-gray-700">Access Restricted</div>
                <p className="text-gray-500">Please login to view your dashboard.</p>
                <a href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Go to Login
                </a>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Welcome, {user.name}</h2>
                    <p className="text-gray-500">{user.department} | Semester {profile?.currentSemester || 1}</p>
                </div>
                <div className="flex items-center space-x-3">
                    <Link to={user.id ? `/profile/${user.id}` : '#'} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                        Portfolio
                    </Link>
                    <div className="bg-white p-2 rounded-full shadow-sm border border-gray-100">
                        <User className="text-gray-600" />
                    </div>
                    <div className="bg-white p-2 rounded-full shadow-sm border border-gray-100 relative">
                        <Bell className="text-gray-600" />
                        {Array.isArray(notifications) && notifications.some(n => !n.isRead) && <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>}
                    </div>
                </div>
            </div>

            {/* Academic Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
                    <div className="p-4 rounded-lg bg-blue-500 text-white mr-4"><BookOpen size={24} /></div>
                    <div>
                        <p className="text-sm text-gray-500">CGPA</p>
                        <p className="text-2xl font-bold text-gray-800">{profile?.cgpa || '-'}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
                    <div className="p-4 rounded-lg bg-purple-500 text-white mr-4"><Award size={24} /></div>
                    <div>
                        <p className="text-sm text-gray-500">Total Credits</p>
                        <p className="text-2xl font-bold text-gray-800">{profile?.totalCredits || '-'}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
                    <div className="p-4 rounded-lg bg-green-500 text-white mr-4"><User size={24} /></div>
                    <div>
                        <p className="text-sm text-gray-500">Attendance</p>
                        <p className="text-2xl font-bold text-gray-800">{profile?.attendance || '-'}%</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activities */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Activity Timeline</h3>
                    <div className="space-y-4">
                        {activities.slice(0, 5).map((activity, i) => (
                            <div key={i} className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition">
                                <div className="w-2 h-2 rounded-full bg-blue-500 mr-4"></div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-gray-800">{activity.title}</h4>
                                    <p className="text-xs text-gray-500">{activity.type} • {activity.date}</p>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs font-medium ${activity.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {activity.status}
                                </span>
                            </div>
                        ))}
                        {activities.length === 0 && <p className="text-gray-500 text-sm">No activities found.</p>}
                    </div>
                </div>

                {/* Notifications Panel */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Notifications</h3>
                    <div className="space-y-4">
                        {notifications.map((n, i) => (
                            <div key={i} className={`p-3 rounded-lg border-l-4 ${n.isRead ? 'border-gray-300 bg-gray-50' : 'border-blue-500 bg-blue-50'}`}>
                                <p className="text-sm text-gray-800">{n.message}</p>
                                <p className="text-xs text-gray-500 mt-1">{n.date}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
