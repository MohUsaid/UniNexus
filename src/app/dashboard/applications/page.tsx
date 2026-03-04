
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, CheckCircle, XCircle, Eye, RefreshCcw, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ApplicationsPage() {
  const { toast } = useToast();
  const [apps, setApps] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState('');

  const fetchApps = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/applications?t=' + Date.now());
      const data = await response.json();
      setApps(Array.isArray(data) ? data : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch applications." });
      setApps([]);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchApps();
  }, []);

  const handleAction = async (id: string, action: 'Approve' | 'Reject' | 'View') => {
    if (action === 'View') {
      toast({ title: "Application Detail", description: `Opening details for ${id}.` });
      return;
    }

    toast({ title: "Processing...", description: `Sending ${action} request to API.` });
    
    try {
      const newStatus = action === 'Approve' ? 'Approved' : 'Rejected';
      const response = await fetch('/api/data/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus })
      });

      if (response.ok) {
        setApps(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
        toast({ title: `Application ${action}d`, description: `The status for ${id} has been updated via API.` });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not update application status." });
    }
  };

  const filteredApps = apps.filter(a => 
    (a.name?.toLowerCase() || "").includes(search.toLowerCase()) || 
    (a.id?.toLowerCase() || "").includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Admission Applications</h1>
            <p className="text-muted-foreground">Manage and process new student applications through the API pipeline.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search applications..." 
                className="pl-9 w-[200px] md:w-[300px]" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" onClick={fetchApps} disabled={loading}>
              <RefreshCcw className={loading ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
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
                {loading ? (
                  <TableRow><TableCell colSpan={6} className="h-32 text-center text-xs font-black uppercase tracking-widest text-muted-foreground">Fetching Admissions Data...</TableCell></TableRow>
                ) : filteredApps.length > 0 ? filteredApps.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="pl-6 font-mono text-xs">{app.id}</TableCell>
                    <TableCell className="font-medium">{app.name}</TableCell>
                    <TableCell>{app.course}</TableCell>
                    <TableCell>{app.date}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={app.status === 'Approved' ? 'default' : app.status === 'Rejected' ? 'destructive' : 'secondary'}
                        className={app.status === 'Approved' ? 'bg-green-100 text-green-700 hover:bg-green-100 border-none' : ''}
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
                )) : (
                  <TableRow><TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic">No applications found in the institutional registry.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
