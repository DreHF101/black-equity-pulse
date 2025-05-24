
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, MessageSquare, Clock, CheckCircle, AlertTriangle, Ban } from 'lucide-react';

const ModerationTable = () => {
  const moderationActions = [
    {
      id: 'MOD-001',
      reporter: 'Sarah Johnson',
      violationType: 'Spam',
      postTitle: 'Best Investment Platform for...',
      status: 'Resolved',
      priority: 'Medium',
      assignedTo: 'Mike Chen',
      createdAt: '2024-05-20 14:30',
      resolvedAt: '2024-05-20 16:45',
      action: 'Post Removed'
    },
    {
      id: 'MOD-002',
      reporter: 'Anonymous',
      violationType: 'Harassment',
      postTitle: 'RE: Community Investment Ideas',
      status: 'In Progress',
      priority: 'High',
      assignedTo: 'Jessica Torres',
      createdAt: '2024-05-21 09:15',
      resolvedAt: null,
      action: 'Under Review'
    },
    {
      id: 'MOD-003',
      reporter: 'Marcus Williams',
      violationType: 'Off-topic',
      postTitle: 'Weekend Plans Discussion',
      status: 'Resolved',
      priority: 'Low',
      assignedTo: 'Alex Rivera',
      createdAt: '2024-05-19 11:20',
      resolvedAt: '2024-05-19 13:30',
      action: 'Warning Issued'
    },
    {
      id: 'MOD-004',
      reporter: 'Lisa Martinez',
      violationType: 'Misinformation',
      postTitle: 'False Statistics About...',
      status: 'Escalated',
      priority: 'High',
      assignedTo: 'David Kim',
      createdAt: '2024-05-22 08:45',
      resolvedAt: null,
      action: 'Admin Review'
    },
    {
      id: 'MOD-005',
      reporter: 'James Wilson',
      violationType: 'Discriminatory',
      postTitle: 'Inappropriate Comments in...',
      status: 'Resolved',
      priority: 'Critical',
      assignedTo: 'Emma Davis',
      createdAt: '2024-05-18 16:20',
      resolvedAt: '2024-05-18 17:00',
      action: 'User Suspended'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Resolved':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Resolved</Badge>;
      case 'In Progress':
        return <Badge className="bg-blue-100 text-blue-800"><Clock className="h-3 w-3 mr-1" />In Progress</Badge>;
      case 'Escalated':
        return <Badge className="bg-red-100 text-red-800"><AlertTriangle className="h-3 w-3 mr-1" />Escalated</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return <Badge variant="destructive">Critical</Badge>;
      case 'High':
        return <Badge className="bg-orange-100 text-orange-800">High</Badge>;
      case 'Medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'Low':
        return <Badge variant="secondary">Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Recent Moderation Actions</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Transparency in our moderation process helps build trust and accountability within our community.
        </p>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Moderation Log
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Case ID</TableHead>
                  <TableHead>Reporter</TableHead>
                  <TableHead>Violation Type</TableHead>
                  <TableHead>Post Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Action Taken</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {moderationActions.map((action) => (
                  <TableRow key={action.id}>
                    <TableCell className="font-medium">{action.id}</TableCell>
                    <TableCell>{action.reporter}</TableCell>
                    <TableCell>{action.violationType}</TableCell>
                    <TableCell className="max-w-48 truncate">{action.postTitle}</TableCell>
                    <TableCell>{getStatusBadge(action.status)}</TableCell>
                    <TableCell>{getPriorityBadge(action.priority)}</TableCell>
                    <TableCell>{action.assignedTo}</TableCell>
                    <TableCell>{action.action}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ModerationTable;
