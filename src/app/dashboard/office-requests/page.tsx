
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, CheckCircle, XCircle, Eye, Clock, FileBadge, History, MessageSquare, AlertTriangle } from 'lucide-react';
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
  const [selectedRequest, setSelectedRequest] = React.useState<any>(null);
  const [isDetailsOpen, setIsDetailsOpen] = React.useState(false);
  const [isRejectOpen, setIsRejectOpen] = React.useState(false);
  const [rejectRemarks, setRejectRemarks] = React.useState('');

  const [requests, setRequests] = React.useState([
    { id: 'REQ-1001', student: 'Bobby', studentId: 'student-123', type: 'Bonafide Certificate', priority: 'High', slaRemaining: '2h 15m', status: 'Under Review', date: '2024-09-01' },
    { id: 'REQ-1002', student: 'Mike', studentId: 'student-456', type: 'ID Card Reissue', priority: 'Medium', slaRemaining: '4h 30m', status: 'Under Review', date: '2024-09-02' },
    { id: 'REQ-1003', student: 'Sarah', studentId: 'student-789', type: 'Transfer Certificate (TC)', priority: 'Critical', slaRemaining: '45m', status: 'Under Review', date: '2024-09-02' },
  ]);

  const handleApprove = (req: any) => {
    toast({
      title: "Request Approved",
      description: `Digitally signed document has been generated for ${req.id}.`,
    });
    setRequests(prev => prev.map(r => r.id === req.id ? { ...r, status: 'Approved' } : r));
    setIsDetailsOpen(false);
  };

  const handleReject = () => {
    if (!rejectRemarks.trim()) {
      toast({ variant: "destructive", title: "Remarks Required", description: "Please provide a reason for rejection." });
      return;
    }
    toast({
      title: "Request Rejected",
      description: `Student will be notified of the decision for ${selectedRequest.id}.`,
    });
    setRequests(prev => prev.map(r => r.id === selectedRequest.id ? { ...r, status: 'Rejected' } : r));
    setIsRejectOpen(false);
    setIsDetailsOpen(false);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-orange-600 bg-orange-50';
      case 'Critical': return 'text-red-600 bg-red-50';
      case 'Medium': return 'text-blue-600 bg-blue-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Service Request Dashboard</h1>
            <p className="text-muted-foreground">Zero-paperwork digital request processing & automation.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by student or ID..." className="pl-9 w-[200px] md:w-[300px]" />
            </div>
            <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Req ID</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Request Type</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>SLA Timer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="pl-6 font-mono text-xs font-bold">{req.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={`https://picsum.photos/seed/${req.studentId}/50/50`} />
                          <AvatarFallback>{req.student[0]}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{req.student}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold">{req.type}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn("border-none px-3 font-bold", getPriorityColor(req.priority))}>
                        {req.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold">
                        <Clock className={cn("h-3 w-3", req.priority === 'Critical' ? 'text-red-500 animate-pulse' : 'text-muted-foreground')} />
                        {req.slaRemaining}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={req.status === 'Approved' ? 'default' : req.status === 'Rejected' ? 'destructive' : 'secondary'}
                        className={req.status === 'Approved' ? 'bg-green-100 text-green-700' : ''}
                      >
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

        {/* Request Details & Processing Modal */}
        <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Process Service Request</DialogTitle>
              <DialogDescription>Review student data and interaction history before issuance.</DialogDescription>
            </DialogHeader>
            
            {selectedRequest && (
              <div className="space-y-6 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border">
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-2">Student Info</p>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={`https://picsum.photos/seed/${selectedRequest.studentId}/50/50`} />
                        <AvatarFallback>{selectedRequest.student[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-bold">{selectedRequest.student}</p>
                        <p className="text-[10px] font-mono text-muted-foreground">{selectedRequest.studentId}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border">
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-2">Request Type</p>
                    <p className="text-sm font-bold">{selectedRequest.type}</p>
                    <p className="text-[10px] text-muted-foreground">Submitted on {selectedRequest.date}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                    <History className="h-4 w-4 text-primary" /> Interaction History
                  </h4>
                  <div className="border rounded-xl divide-y overflow-hidden text-[11px]">
                    <div className="p-3 flex justify-between bg-white hover:bg-slate-50">
                      <span>Previous TC Request</span>
                      <Badge variant="outline" className="text-[9px]">Cancelled</Badge>
                    </div>
                    <div className="p-3 flex justify-between bg-white hover:bg-slate-50">
                      <span>Grievance: Transport Delay</span>
                      <Badge variant="outline" className="text-[9px] bg-green-50 text-green-700 border-none">Resolved</Badge>
                    </div>
                    <div className="p-3 flex justify-between bg-white hover:bg-slate-50">
                      <span>Fee Extension (Aug 24)</span>
                      <Badge variant="outline" className="text-[9px] bg-blue-50 text-blue-700 border-none">Approved</Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex gap-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
                  <p className="text-[11px] text-amber-800 leading-relaxed font-medium">
                    Automated Check: All mandatory documents for {selectedRequest.type} are verified in the central database. Digital signature ready.
                  </p>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                  <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => setIsRejectOpen(true)}>
                    <XCircle className="mr-2 h-4 w-4" /> Reject
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700" onClick={() => handleApprove(selectedRequest)}>
                    <CheckCircle className="mr-2 h-4 w-4" /> Approve & Issue PDF
                  </Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Rejection Remarks Modal */}
        <Dialog open={isRejectOpen} onOpenChange={setIsRejectOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rejection Remarks</DialogTitle>
              <DialogDescription>State the reason for rejecting this request. Mandatory for audit trails.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Rejection Reason</Label>
                <Textarea 
                  placeholder="e.g., Incomplete documentation, Outstanding fees from previous session..." 
                  className="min-h-[120px]"
                  value={rejectRemarks}
                  onChange={(e) => setRejectRemarks(e.target.value)}
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsRejectOpen(false)}>Cancel</Button>
                <Button variant="destructive" onClick={handleReject}>Confirm Rejection</Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
