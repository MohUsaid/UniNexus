
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, Clock, Search, RefreshCcw, Loader2, Home } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function HostelLeavesPage() {
  const { toast } = useToast();
  const [leaves, setLeaves] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState('');

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/leave_requests?t=' + Date.now());
      const data = await response.json();
      setLeaves(Array.isArray(data) ? data : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch leave records." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchLeaves();
  }, []);

  const handleStatusUpdate = async (id: string, status: 'Approved' | 'Rejected') => {
    try {
      const leave = leaves.find(l => l.id === id);
      const res = await fetch('/api/data/leave_requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...leave, status })
      });
      if (res.ok) {
        toast({ title: `Leave ${status}`, description: `Record updated successfully.` });
        fetchLeaves();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Update failed." });
    }
  };

  const filteredLeaves = leaves.filter(l => 
    l.studentName?.toLowerCase().includes(search.toLowerCase()) || 
    l.studentId?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase">Leave Registry</h1>
            <p className="text-muted-foreground font-medium">Process and monitor student hostel leave applications.</p>
          </div>
          <Button variant="outline" size="icon" onClick={fetchLeaves} disabled={loading}>
            <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
          </Button>
        </div>

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by student or ID..." 
            className="pl-9 h-10" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Resident Details</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Decision</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing Registry...</TableCell></TableRow>
                ) : filteredLeaves.length > 0 ? filteredLeaves.map((l) => (
                  <TableRow key={l.id} className="hover:bg-slate-50 transition-colors">
                    <TableCell className="pl-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-sm">{l.studentName}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">ID: {l.studentId} • Room: {l.room}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] font-bold border-slate-200">{l.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-foreground">{l.fromDate} to {l.toDate}</span>
                        <span className="text-[10px] text-muted-foreground italic line-clamp-1">{l.reason}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "text-[9px] font-black uppercase tracking-widest border-none px-3",
                          l.status === 'Approved' ? 'bg-green-100 text-green-700' :
                          l.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        )}
                      >
                        {l.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      {l.status === 'Pending' ? (
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="text-green-600 h-8 w-8" onClick={() => handleStatusUpdate(l.id, 'Approved')}><CheckCircle2 className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon" className="text-red-600 h-8 w-8" onClick={() => handleStatusUpdate(l.id, 'Rejected')}><XCircle className="h-4 w-4" /></Button>
                        </div>
                      ) : (
                        <span className="text-[10px] font-bold text-muted-foreground uppercase">Processed</span>
                      )}
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">No leave applications found.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
