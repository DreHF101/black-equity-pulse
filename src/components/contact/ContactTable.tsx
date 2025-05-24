
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const ContactTable = () => {
  const recentInquiries = [
    {
      id: '001',
      name: 'Sarah Johnson',
      type: 'Investment',
      status: 'Resolved',
      date: '2024-05-20',
      priority: 'High'
    },
    {
      id: '002',
      name: 'Marcus Williams',
      type: 'Partnership',
      status: 'In Progress',
      date: '2024-05-19',
      priority: 'Medium'
    },
    {
      id: '003',
      name: 'Angela Davis',
      type: 'General',
      status: 'New',
      date: '2024-05-18',
      priority: 'Low'
    },
    {
      id: '004',
      name: 'David Thompson',
      type: 'Support',
      status: 'Resolved',
      date: '2024-05-17',
      priority: 'High'
    },
    {
      id: '005',
      name: 'Lisa Martinez',
      type: 'Media',
      status: 'In Progress',
      date: '2024-05-16',
      priority: 'Medium'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Resolved':
        return <Badge className="bg-green-100 text-green-800">Resolved</Badge>;
      case 'In Progress':
        return <Badge className="bg-yellow-100 text-yellow-800">In Progress</Badge>;
      case 'New':
        return <Badge className="bg-blue-100 text-blue-800">New</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <Badge variant="destructive">High</Badge>;
      case 'Medium':
        return <Badge className="bg-orange-100 text-orange-800">Medium</Badge>;
      case 'Low':
        return <Badge variant="secondary">Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Recent Inquiries</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentInquiries.map((inquiry) => (
              <TableRow key={inquiry.id}>
                <TableCell className="font-medium">#{inquiry.id}</TableCell>
                <TableCell>{inquiry.name}</TableCell>
                <TableCell>{inquiry.type}</TableCell>
                <TableCell>{getStatusBadge(inquiry.status)}</TableCell>
                <TableCell>{getPriorityBadge(inquiry.priority)}</TableCell>
                <TableCell>{inquiry.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default ContactTable;
