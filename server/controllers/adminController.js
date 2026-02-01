exports.getAnalytics = (req, res) => {
    // Mock analytics data
    const analytics = {
        totalCertifications: 150,
        pendingApprovals: 45,
        topDepartment: 'Computer Science',
        yearlyGrowth: [10, 25, 40, 65, 90, 115] // Mock data regarding monthly submissions
    };
    res.json(analytics);
};

exports.exportReport = (req, res) => {
    // Mock CSV export
    const csvContent = "ID,Title,Type,Status\n1,AI Conf,Conference,Approved\n2,React WS,Certification,Pending";
    res.header('Content-Type', 'text/csv');
    res.attachment('report.csv');
    res.send(csvContent);
};
