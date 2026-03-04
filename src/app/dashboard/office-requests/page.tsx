
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, CheckCircle, XCircle, Eye, Clock, History, Loader2, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function OfficeRequestsPage() {
  const { toast } = useToast();
  const [requests, setRequests] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedRequest, setSelectedRequest] = React.useState<any>(null);
  const [isDetailsOpen, setIsDetailsOpen] = React.useState(false);
  const [isRejectOpen, setIsRejectOpen] = React.useState(false);
  const [rejectRemarks, setRejectRemarks] = React.useState('');
  const [search, setSearch] = React.useState('');

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/service_requests?t=' + Date.now());
      const data = await response.json();
      setRequests(Array.isArray(data) ? data : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch requests." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchRequests();
  }, []);

  const handleStatusUpdate = async (reqId: string, status: string, remarks?: string) => {
    try {
      const req = requests.find(r => r.id === reqId);
      const response = await fetch('/api/data/service_requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...req, status, remarks })
      });

      if (response.ok) {
        toast({ title: `Request ${status}`, description: `Status updated for ${reqId}.` });
        fetchRequests();
        setIsDetailsOpen(false);
        setIsRejectOpen(false);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not update status." });
    }
  };

  const filteredRequests = requests.filter(r => 
    r.id.toLowerCase().includes(search.toLowerCase()) || 
    r.studentId?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Service Requests</h1>
            <p className="text-muted-foreground">Manage and process digital student service applications.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search requests..." 
                className="pl-9 w-[200px]" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" onClick={fetchRequests} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Req ID</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={6} className="h-32 text-center text-xs font-black uppercase tracking-widest text-muted-foreground">Syncing Requests...</TableCell></TableRow>
                ) : filteredRequests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="pl-6 font-mono text-xs font-bold">{req.id}</TableCell>
                    <TableCell className="text-xs font-mono">{req.studentId}</TableCell>
                    <TableCell className="font-semibold">{req.type}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn(
                        "border-none px-3 font-bold", 
                        req.priority === 'High' ? 'text-red-600 bg-red-50' : 'text-blue-600 bg-blue-50'
                      )}>
                        {req.priority || 'Medium'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={req.status === 'Approved' ? 'default' : req.status === 'Rejected' ? 'destructive' : 'secondary'}>
                        {req.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="sm" onClick={() => { setSelectedRequest(req); setIsDetailsOpen(true); }}>
                        Process <Eye className="ml-2 h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
          <DialogContent className="max-w-xl">
            <DialogHeader>
              <DialogTitle>Process Request</DialogTitle>
              <DialogDescription>Review data before issuance.</DialogDescription>
            </DialogHeader>
            {selectedRequest && (
              <div className="space-y-6 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border">
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-2">Student</p>
                    <p className="text-sm font-bold">{selectedRequest.studentId}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border">
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-2">Service</p>
                    <p className="text-sm font-bold">{selectedRequest.type}</p>
                  </div>
                </div>
                <DialogFooter className="gap-2">
                  <Button variant="outline" className="text-red-600" onClick={() => setIsRejectOpen(true)}>
                    <XCircle className="mr-2 h-4 w-4" /> Reject
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700" onClick={() => handleStatusUpdate(selectedRequest.id, 'Approved')}>
                    <CheckCircle className="mr-2 h-4 w-4" /> Approve
                  </Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={isRejectOpen} onOpenChange={setIsRejectOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rejection Reason</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <Textarea 
                placeholder="Reason..." 
                value={rejectRemarks}
                onChange={(e) => setRejectRemarks(e.target.value)}
              />
              <DialogFooter>
                <Button onClick={() => handleStatusUpdate(selectedRequest.id, 'Rejected', rejectRemarks)}>Confirm Rejection</Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
