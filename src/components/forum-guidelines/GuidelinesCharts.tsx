
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const GuidelinesCharts = () => {
  const complianceData = [
    { month: 'Jan', compliance: 96.5, violations: 145 },
    { month: 'Feb', compliance: 97.2, violations: 132 },
    { month: 'Mar', compliance: 97.8, violations: 118 },
    { month: 'Apr', compliance: 98.1, violations: 95 },
    { month: 'May', compliance: 98.2, violations: 87 },
    { month: 'Jun', compliance: 98.2, violations: 89 }
  ];

  const violationTypes = [
    { name: 'Spam', value: 35, color: '#ef4444' },
    { name: 'Off-topic', value: 28, color: '#f59e0b' },
    { name: 'Disrespectful', value: 18, color: '#3b82f6' },
    { name: 'Misinformation', value: 12, color: '#8b5cf6' },
    { name: 'Other', value: 7, color: '#6b7280' }
  ];

  const responseTimeData = [
    { day: 'Mon', avgHours: 3.2 },
    { day: 'Tue', avgHours: 4.1 },
    { day: 'Wed', avgHours: 3.8 },
    { day: 'Thu', avgHours: 4.5 },
    { day: 'Fri', avgHours: 5.2 },
    { day: 'Sat', avgHours: 6.1 },
    { day: 'Sun', avgHours: 4.8 }
  ];

  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Compliance Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={complianceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[95, 100]} />
              <Tooltip 
                formatter={(value, name) => [
                  name === 'compliance' ? `${value}%` : value,
                  name === 'compliance' ? 'Compliance Rate' : 'Violations'
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="compliance" 
                stroke="#22c55e" 
                strokeWidth={3}
                dot={{ fill: '#22c55e', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Violation Types Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={violationTypes}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {violationTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Average Response Time by Day</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip formatter={(value) => [`${value} hours`, 'Response Time']} />
              <Bar dataKey="avgHours" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default GuidelinesCharts;
