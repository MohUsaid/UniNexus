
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
  Bus
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { mockServiceRequests } from '@/lib/mock-data';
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
  const [requests, setRequests] = React.useState(mockServiceRequests);

  const handleNewRequest = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted",
      description: "Your digital service request has been sent for review.",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary">Campus Services</h1>
            <p className="text-muted-foreground font-medium">Digital requests and document automation.</p>
          </div>
          <Dialog>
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
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose service type..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bonafide">Bonafide Certificate</SelectItem>
                      <SelectItem value="id-reissue">ID Card Reissue</SelectItem>
                      <SelectItem value="fee-ext">Fee Extension Request</SelectItem>
                      <SelectItem value="hostel-leave">Hostel Leave Request</SelectItem>
                      <SelectItem value="bus-pass">Bus Pass Renewal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Purpose / Remarks</Label>
                  <Textarea placeholder="Explain why you need this service..." className="min-h-[100px]" required />
                </div>
                <div className="p-4 bg-muted/50 rounded-xl space-y-3">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Automation Note</p>
                  <p className="text-xs text-muted-foreground italic leading-relaxed">
                    AI-driven routing will automatically send this request to the relevant department (Office, Accounts, or Warden).
                  </p>
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full">Submit Application</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-none shadow-sm bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group">
            <CardHeader className="pb-2">
              <FileText className="h-8 w-8 text-primary mb-2 transition-transform group-hover:scale-110" />
              <CardTitle className="text-lg">Bonafide Certificate</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Standardized document for bank, passport, or internship purposes. 24h approval time.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group">
            <CardHeader className="pb-2">
              <IdCard className="h-8 w-8 text-primary mb-2 transition-transform group-hover:scale-110" />
              <CardTitle className="text-lg">ID Card Reissue</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Lost or damaged your card? Request a high-security digital or physical reissue.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group">
            <CardHeader className="pb-2">
              <Home className="h-8 w-8 text-primary mb-2 transition-transform group-hover:scale-110" />
              <CardTitle className="text-lg">Hostel Leave</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Mandatory for staying out after curfew or weekend trips. Auto-routed to Warden.</p>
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
              <div className="relative w-64">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search requests..." className="pl-9 h-9" />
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
                {requests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="pl-6 font-mono text-[11px] font-bold">{req.id}</TableCell>
                    <TableCell className="font-semibold">{req.type}</TableCell>
                    <TableCell className="text-muted-foreground">{new Date(req.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "px-3 py-1 border-none shadow-sm",
                          req.status === 'Approved' ? 'bg-green-100 text-green-700' :
                          req.status === 'Under Review' ? 'bg-amber-100 text-amber-700' :
                          req.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                          'bg-slate-100 text-slate-700'
                        )}
                      >
                        {req.status === 'Approved' && <CheckCircle2 className="mr-1.5 h-3 w-3" />}
                        {req.status === 'Under Review' && <Clock className="mr-1.5 h-3 w-3" />}
                        {req.status === 'Rejected' && <XCircle className="mr-1.5 h-3 w-3" />}
                        {req.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="sm" onClick={() => toast({ title: "View Details", description: `Details for ${req.id} opening...` })}>
                        Details <ArrowRight className="ml-2 h-3 w-3" />
                      </Button>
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
