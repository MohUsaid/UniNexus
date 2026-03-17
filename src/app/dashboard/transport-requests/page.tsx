
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, Search, RefreshCcw, Loader2, MessageSquare, UserCircle, Bus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { TransportRequest } from '@/lib/types';

export default function TransportRequestsQueuePage() {
  const { toast } = useToast();
  const [requests, setRequests] = React.useState<TransportRequest[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState('');
  const [selectedRequest, setSelectedRequest] = React.useState<TransportRequest | null>(null);
  const [isDecisionOpen, setIsDecisionOpen] = React.useState(false);
  const [remarks, setRemarks] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/transport_requests?t=' + Date.now());
      const data = await response.json();
      setRequests(Array.isArray(data) ? data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch request history." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchRequests();
  }, []);

  const handleDecision = async (status: 'Approved' | 'Rejected') => {
    if (!selectedRequest) return;
    setIsSubmitting(true);
    try {
      const updated = { ...selectedRequest, status, adminRemarks: remarks };
      const res = await fetch('/api/data/transport_requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      if (res.ok) {
        toast({ title: `Request ${status}`, description: `Decision successfully persisted to institutional registry.` });
        setIsDecisionOpen(false);
        setRemarks('');
        setSelectedRequest(null);
        fetchRequests();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to update status." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredRequests = requests.filter(r => 
    r.studentName?.toLowerCase().includes(search.toLowerCase()) || 
    r.studentId?.toLowerCase().includes(search.toLowerCase()) ||
    r.type?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase flex items-center gap-2">
              <Bus className="h-8 w-8" /> Subscription Queue
            </h1>
            <p className="text-muted-foreground font-medium">Process student transit changes and new subscription nodes.</p>
          </div>
          <Button variant="outline" size="icon" onClick={fetchRequests} disabled={loading}>
            <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
          </Button>
        </div>

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by student or request type..." 
            className="pl-9 h-10 border-slate-200" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Student Identity</TableHead>
                  <TableHead>Service Request</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing Service Registry...</TableCell></TableRow>
                ) : filteredRequests.length > 0 ? filteredRequests.map((r) => (
                  <TableRow key={r.id} className="hover:bg-slate-50/50 transition-colors group">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary"><UserCircle className="h-5 w-5" /></div>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm">{r.studentName}</span>
                          <span className="text-[10px] text-muted-foreground font-mono uppercase">ID: {r.studentId}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest border-slate-200 py-1 px-3 bg-white">{r.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-[300px]">
                        <p className="text-xs font-medium text-foreground line-clamp-2">{r.details}</p>
                        <p className="text-[9px] text-muted-foreground font-bold mt-1 uppercase tracking-tighter">Submitted: {new Date(r.timestamp).toLocaleDateString()}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "text-[9px] font-black uppercase tracking-widest border-none px-3 py-1",
                          r.status === 'Approved' ? 'bg-green-100 text-green-700' :
                          r.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        )}
                      >
                        {r.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      {r.status === 'Pending' ? (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="font-black text-[10px] uppercase text-primary hover:bg-primary/5 h-9"
                          onClick={() => { setSelectedRequest(r); setIsDecisionOpen(true); }}
                        >
                          Process <CheckCircle2 className="ml-2 h-3 w-3" />
                        </Button>
                      ) : (
                        <span className="text-[10px] font-black text-muted-foreground uppercase opacity-50 px-3">Resolved</span>
                      )}
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">No subscription requests in queue.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={isDecisionOpen} onOpenChange={setIsDecisionOpen}>
          <DialogContent className="rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black uppercase tracking-tight">Review Service Request</DialogTitle>
              <DialogDescription className="font-medium">Verify seat availability and route eligibility before making a decision.</DialogDescription>
            </DialogHeader>
            {selectedRequest && (
              <div className="space-y-6 pt-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-[10px] font-black uppercase text-muted-foreground">Request Type</span>
                    <Badge className="bg-primary text-white border-none font-black text-[9px]">{selectedRequest.type}</Badge>
                  </div>
                  <p className="text-xs font-bold leading-relaxed">"{selectedRequest.details}"</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Admin Remarks</Label>
                  <Textarea 
                    placeholder="Provide reasoning for approval or rejection..." 
                    className="rounded-xl min-h-[100px]" 
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                  />
                </div>
                <DialogFooter className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="destructive" 
                    className="h-12 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-destructive/20" 
                    onClick={() => handleDecision('Rejected')}
                    disabled={isSubmitting}
                  >
                    Reject
                  </Button>
                  <Button 
                    className="h-12 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20" 
                    onClick={() => handleDecision('Approved')}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" /> : "Approve"}
                  </Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
