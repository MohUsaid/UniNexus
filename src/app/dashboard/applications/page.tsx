
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, CheckCircle, XCircle, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ApplicationsPage() {
  const { toast } = useToast();
  const [apps, setApps] = React.useState([
    { id: 'APP-24-001', name: 'Alice Johnson', course: 'B.Tech CS', status: 'Pending', date: '2024-08-28' },
    { id: 'APP-24-002', name: 'Bob Smith', course: 'MBA Marketing', status: 'Approved', date: '2024-08-25' },
    { id: 'APP-24-003', name: 'Charlie Brown', course: 'B.Sc Physics', status: 'Rejected', date: '2024-08-24' },
    { id: 'APP-24-004', name: 'Diana Prince', course: 'M.Tech AI', status: 'Pending', date: '2024-08-29' },
  ]);

  const handleAction = (id: string, action: 'Approve' | 'Reject' | 'View') => {
    toast({
      title: `${action}ing Application`,
      description: `Action initiated for ${id}.`,
    });
    
    if (action !== 'View') {
      setApps(prev => prev.map(a => a.id === id ? { ...a, status: action === 'Approve' ? 'Approved' : 'Rejected' } : a));
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Admission Applications</h1>
            <p className="text-muted-foreground">Manage and process new student applications.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search applications..." className="pl-9 w-[200px] md:w-[300px]" />
            </div>
            <Button variant="outline" size="icon" onClick={() => toast({ title: "Filter", description: "Filtering options coming soon." })}><Filter className="h-4 w-4" /></Button>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">App ID</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Applied Course</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apps.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="pl-6 font-mono text-xs">{app.id}</TableCell>
                    <TableCell className="font-medium">{app.name}</TableCell>
                    <TableCell>{app.course}</TableCell>
                    <TableCell>{app.date}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={app.status === 'Approved' ? 'default' : app.status === 'Rejected' ? 'destructive' : 'secondary'}
                        className={app.status === 'Approved' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}
                      >
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6 space-x-2">
                      <Button variant="ghost" size="icon" onClick={() => handleAction(app.id, 'View')}><Eye className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-green-600" onClick={() => handleAction(app.id, 'Approve')}><CheckCircle className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-red-600" onClick={() => handleAction(app.id, 'Reject')}><XCircle className="h-4 w-4" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
