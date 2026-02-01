import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import ActivityForm from './components/ActivityForm';
import AdminDashboard from './components/AdminDashboard';
import PublicProfile from './components/PublicProfile';
import Login from './pages/Login';
import Register from './pages/Register';
import { LayoutDashboard, Upload, ShieldCheck, FileText, LogOut } from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const profileLink = user.id ? `/profile/${user.id}` : '#';

    // Don't show sidebar on auth pages
    if (['/login', '/register'].includes(location.pathname)) return null;

    return (
        <div className="w-64 bg-white shadow-md z-10 hidden md:flex flex-col h-full">
            <div className="p-6 border-b">
                <h1 className="text-xl font-bold text-blue-600">Student Hub</h1>
            </div>
            <nav className="p-4 space-y-2 flex-1">
                <Link to="/" className="flex items-center p-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors">
                    <LayoutDashboard size={20} className="mr-3" />
                    Dashboard
                </Link>
                <Link to="/upload" className="flex items-center p-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors">
                    <Upload size={20} className="mr-3" />
                    Upload Activity
                </Link>

                <hr className="my-2 border-gray-100" />
                <Link to="/admin" className="flex items-center p-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors">
                    <ShieldCheck size={20} className="mr-3" />
                    Admin Portal
                </Link>
            </nav>
            <div className="p-4 border-t">
                <Link to="/login" className="flex items-center p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors" onClick={() => localStorage.removeItem('user')}>
                    <LogOut size={20} className="mr-3" />
                    Logout
                </Link>
            </div>
        </div>
    );
}

function App() {
    return (
        <Router>
            <div className="flex h-screen bg-gray-50">
                <Sidebar />

                {/* Main Content */}
                <div className="flex-1 overflow-auto">
                    <div className="md:hidden bg-white p-4 shadow-sm">
                        <span className="font-bold text-blue-600">Student Hub</span>
                    </div>

                    <div className="p-8">
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/upload" element={<ActivityForm />} />
                            <Route path="/admin" element={<AdminDashboard />} />
                            <Route path="/profile/:studentId" element={<PublicProfile />} />
                        </Routes>
                    </div>
                </div>
            </div>
        </Router>
    );
}

export default App;
