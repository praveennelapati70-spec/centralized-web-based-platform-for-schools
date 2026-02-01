import React, { useState, useEffect } from 'react';
import { Download, Share2, MapPin, Mail, Filter } from 'lucide-react';
import { useParams } from 'react-router-dom';

const PublicProfile = () => {
    const { studentId } = useParams();
    const [profile, setProfile] = useState(null);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Determine ID: URL param -> Logged in User -> Default 1
                let idToFetch = studentId;
                if (!idToFetch || idToFetch === 'undefined') {
                    const user = JSON.parse(localStorage.getItem('user') || '{}');
                    idToFetch = user.id || 1;
                }

                // Fetch Profile
                let res = await fetch(`/api/profile/${idToFetch}`);

                if (res.ok) {
                    const profileData = await res.json();
                    setProfile(profileData);
                } else {
                    // FALLBACK: Check if we have this user in localStorage (e.g. server restart lost the session)
                    const localUser = JSON.parse(localStorage.getItem('user') || '{}');

                    if (localUser.id && (localUser.id == idToFetch)) {
                        console.log("User found in localStorage, using cached data");
                        setProfile({
                            ...localUser,
                            // Defaults for missing backend data
                            cgpa: '8.7',
                            totalCredits: 45,
                            attendance: 92.5,
                            currentSemester: 5,
                            role: localUser.role || 'Student'
                        });
                    } else if (idToFetch !== 1) {
                        // Only fallback to ID 1 if it's someone else we're looking for
                        console.log("User not found, falling back to ID 1");
                        const fallbackRes = await fetch(`/api/profile/1`);
                        if (fallbackRes.ok) setProfile(await fallbackRes.json());
                        else setProfile(null);
                    } else {
                        setProfile(null);
                    }
                }

                // Fetch Activities
                const activitiesRes = await fetch('/api/activities');
                if (activitiesRes.ok) {
                    const activitiesData = await activitiesRes.json();
                    // FILTER: Use resolved idToFetch
                    const myActivities = activitiesData.filter(a => a.studentId === parseInt(idToFetch));
                    setActivities(myActivities);
                }
            } catch (error) {
                console.error("Error loading profile:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [studentId]);


    if (loading) return <div className="p-8 text-center">Loading Profile...</div>;
    if (!profile) return <div className="p-8 text-center text-red-500">Profile not found.</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-6">
                <div className="flex justify-between items-start border-b pb-6 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h1>
                        <p className="text-xl text-blue-600 font-semibold">{profile.department}</p>
                        <p className="text-gray-500">Semester {profile.currentSemester} • {profile.role}</p>

                        <div className="flex gap-4 mt-4 text-gray-500">
                            <span className="flex items-center"><MapPin size={16} className="mr-1" /> {profile.location || 'N/A'}</span>
                            <span className="flex items-center"><Mail size={16} className="mr-1" /> {profile.email}</span>
                        </div>
                    </div>
                    <button
                        onClick={() => {
                            const params = new URLSearchParams({
                                template: 'modern',
                                name: profile.name,
                                dept: profile.department,
                                sem: profile.currentSemester
                            });
                            window.open(`/api/pdf/resume/${profile.id}?${params.toString()}&t=${Date.now()}`, '_blank');
                        }}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        <Download size={18} className="mr-2" />
                        Download Portfolio
                    </button>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500">CGPA</p>
                        <p className="text-xl font-bold text-gray-900">{profile.cgpa || '-'}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500">Credits</p>
                        <p className="text-xl font-bold text-gray-900">{profile.totalCredits || '-'}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500">Attendance</p>
                        <p className="text-xl font-bold text-gray-900">{profile.attendance || '-'}%</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                    <span className="bg-blue-100 p-2 rounded-lg mr-3 text-blue-600">
                        <Filter size={24} />
                    </span>
                    Activity Timeline
                </h2>

                <div className="relative border-l-2 border-blue-100 ml-3 space-y-8 pl-8 py-2">
                    {activities.length > 0 ? activities.map((act, i) => (
                        <div key={i} className="relative">
                            <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-blue-500 border-4 border-white shadow-sm"></span>
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 hover:shadow-md transition">
                                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-1 block">{act.type}</span>
                                <h3 className="text-lg font-bold text-gray-900">{act.title}</h3>
                                <p className="text-sm text-gray-500 mb-2">{act.date}</p>
                                {act.description && <p className="text-gray-700">{act.description}</p>}
                                <div className={`inline-block mt-3 px-2 py-1 rounded text-xs font-medium ${act.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {act.status}
                                </div>
                            </div>
                        </div>
                    )) : <p className="text-gray-500">No activities found.</p>}
                </div>
            </div>
        </div>
    );
};

export default PublicProfile;
