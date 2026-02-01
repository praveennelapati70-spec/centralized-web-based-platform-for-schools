import React, { useState } from 'react';
import { Upload, X, CheckCircle } from 'lucide-react';

const ActivityForm = () => {
    const [file, setFile] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        type: 'Workshop',
        organizer: '',
        date: '',
        duration: '',
        credits: '',
        description: ''
    });

    const categories = [
        "Workshop", "Conference", "Online Course", "Competition (Tech)", "Competition (Non-Tech)",
        "Club Activity", "Cultural Activity", "Volunteering", "NSS/NCC", "Hackathon",
        "Industrial Visit", "Internship", "Research Paper", "Sports", "Leadership"
    ];

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const studentId = user.id || 1; // Fallback to 1 if not found

        try {
            const response = await fetch('/api/activities', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, studentId }),
            });

            if (response.ok) {
                alert('Activity submitted successfully!');
                setFormData({ title: '', type: 'Workshop', organizer: '', date: '', duration: '', credits: '', description: '' });
                setFile(null);
            } else {
                alert('Failed to submit activity.');
            }
        } catch (error) {
            console.error('Error submitting:', error);
            alert('Error submitting activity.');
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Upload New Activity</h2>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">

                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Activity Types</label>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Credits / Points</label>
                        <input
                            type="number"
                            name="credits"
                            value={formData.credits}
                            onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="e.g. 5"
                        />
                    </div>
                </div>

                {/* Row 2 */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Activity Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="e.g. Advanced AI Workshop or Hackathon 2024"
                        required
                    />
                </div>

                {/* Row 3 */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Organizer / Institution</label>
                    <input
                        type="text"
                        name="organizer"
                        value={formData.organizer}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="e.g. IIT Madras, NPTEL, Tech Club"
                        required
                    />
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                        <input
                            type="text"
                            name="duration"
                            value={formData.duration}
                            onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="e.g. 2 Weeks, 3 Days"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-32"
                        placeholder="Describe your role, learnings, or achievement..."
                    ></textarea>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Proof (Certificate/Picture)</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer relative">
                        <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} />
                        {file ? (
                            <div className="flex items-center justify-center text-green-600">
                                <CheckCircle size={24} className="mr-2" />
                                <span className="font-medium">{file.name}</span>
                            </div>
                        ) : (
                            <div className="text-gray-500">
                                <Upload size={40} className="mx-auto mb-2 text-gray-400" />
                                <p>Click to upload or drag and drop PDF/JPG</p>
                            </div>
                        )}
                    </div>
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                    Submit for Verification
                </button>
            </form>
        </div>
    );
};

export default ActivityForm;
