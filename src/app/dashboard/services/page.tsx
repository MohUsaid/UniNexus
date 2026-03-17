
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Plus, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Search,
  ArrowRight,
  IdCard,
  Home,
  Loader2,
  RefreshCcw,
  Monitor
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

export default function ServicesPage() {
  const { toast } = useToast();
  const [user, setUser] = React.useState<any>(null);
  const [requests, setRequests] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const [formData, setFormData] = React.useState({
    type: '',
    remarks: '',
    priority: 'Medium'
  });

  const fetchRequests = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/data/service_requests?studentId=${id}&t=${Date.now()}`);
      const data = await res.json();
      setRequests(Array.isArray(data) ? data : []);
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Error", description: "Failed to fetch request history." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      fetchRequests(u.id);
    }
  }, []);

  const handleNewRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !formData.type) return;

    setIsSubmitting(true);
    try {
      const newReq = {
        id: 'REQ-' + Math.floor(Math.random() * 10000),
        studentId: user.id,
        type: formData.type,
        remarks: formData.remarks,
        priority: formData.priority,
        status: 'Under Review',
        timestamp: new Date().toISOString()
      };

      const res = await fetch('/api/data/service_requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReq)
      });

      if (res.ok) {
        toast({ title: "Request Submitted", description: "Sent to administration for processing." });
        setIsDialogOpen(false);
        setFormData({ type: '', remarks: '', priority: 'Medium' });
        fetchRequests(user.id);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not save request." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary">Campus Services</h1>
            <p className="text-muted-foreground font-medium">Digital requests and document automation.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={() => user && fetchRequests(user.id)} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="shadow-lg shadow-primary/20">
                  <Plus className="mr-2 h-5 w-5" /> New Service Request
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Apply for Campus Service</DialogTitle>
                  <DialogDescription>Select the type of service or document you require from the administration.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleNewRequest} className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <Label>Service Category</Label>
                    <Select onValueChange={(v) => setFormData({...formData, type: v})} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose service type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bonafide Certificate">Bonafide Certificate</SelectItem>
                        <SelectItem value="ID Card Reissue">ID Card Reissue</SelectItem>
                        <SelectItem value="Fee Extension Request">Fee Extension Request</SelectItem>
                        <SelectItem value="Hostel Leave Request">Hostel Leave Request</SelectItem>
                        <SelectItem value="Bus Pass Renewal">Bus Pass Renewal</SelectItem>
                        <SelectItem value="IT / Portal Support">IT / Portal Support (Login/Password)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Priority</Label>
                    <Select onValueChange={(v) => setFormData({...formData, priority: v})} defaultValue="Medium">
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Purpose / Remarks</Label>
                    <Textarea 
                      placeholder="Explain the issue or purpose (e.g., Login problems, Password reset)..." 
                      className="min-h-[100px]" 
                      value={formData.remarks}
                      onChange={(e) => setFormData({...formData, remarks: e.target.value})}
                      required 
                    />
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? <Loader2 className="animate-spin" /> : "Submit Application"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group">
            <CardHeader className="pb-2">
              <FileText className="h-8 w-8 text-primary mb-2 transition-transform group-hover:scale-110" />
              <CardTitle className="text-lg">Bonafide</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[10px] text-muted-foreground">Standardized documents for bank or passport. 24h approval.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group">
            <CardHeader className="pb-2">
              <IdCard className="h-8 w-8 text-primary mb-2 transition-transform group-hover:scale-110" />
              <CardTitle className="text-lg">ID Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[10px] text-muted-foreground">Lost or damaged card? Request a high-security reissue.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group">
            <CardHeader className="pb-2">
              <Home className="h-8 w-8 text-primary mb-2 transition-transform group-hover:scale-110" />
              <CardTitle className="text-lg">Hostel Leave</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[10px] text-muted-foreground">Stay out after curfew or weekend trips. Auto-routed to Warden.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-amber-50 hover:bg-amber-100 transition-colors cursor-pointer group border-l-4 border-l-amber-500">
            <CardHeader className="pb-2">
              <Monitor className="h-8 w-8 text-amber-600 mb-2 transition-transform group-hover:scale-110" />
              <CardTitle className="text-lg text-amber-900">IT / Portal Support</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[10px] text-amber-800/70 font-medium">Report login issues or password resets for fast-track IT response.</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Request History</CardTitle>
                <CardDescription>Monitor the approval status of your submitted applications.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Request ID</TableHead>
                  <TableHead>Service Type</TableHead>
                  <TableHead>Date Submitted</TableHead>
                  <TableHead>Current Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-xs font-black uppercase tracking-widest text-muted-foreground">Syncing history...</TableCell></TableRow>
                ) : requests.length > 0 ? requests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="pl-6 font-mono text-[11px] font-bold">{req.id}</TableCell>
                    <TableCell className="font-semibold text-xs">{req.type}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{new Date(req.timestamp).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "px-3 py-1 border-none shadow-sm text-[10px] font-bold uppercase",
                          req.status === 'Approved' ? 'bg-green-100 text-green-700' :
                          req.status === 'Under Review' ? 'bg-amber-100 text-amber-700' :
                          req.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                          'bg-slate-100 text-slate-700'
                        )}
                      >
                        {req.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="sm" onClick={() => toast({ title: "Service Details", description: req.remarks || "No additional remarks." })}>
                        Details <ArrowRight className="ml-2 h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic text-xs">No service requests found.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
