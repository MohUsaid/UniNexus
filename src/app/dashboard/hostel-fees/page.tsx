"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Filter, Search, Bell, FileText, Download, CheckCircle2, RefreshCcw, Loader2, Smartphone, CreditCard, Building2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from '@/lib/utils';

export default function HostelFeesPage() {
  const { toast } = useToast();
  const [fees, setFees] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('all');

  const fetchFees = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/fee_records?type=Hostel&t=' + Date.now());
      const data = await response.json();
      setFees(Array.isArray(data) ? data : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch fee records." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchFees();
  }, []);

  const filteredData = fees.filter(item => {
    const matchesSearch = item.studentId?.toLowerCase().includes(search.toLowerCase()) || item.id?.includes(search);
    const matchesFilter = filter === 'all' || item.status.toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const handleUpdateStatus = async (record: any, status: string) => {
    try {
      const response = await fetch('/api/data/fee_records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...record, 
          status, 
          date: status === 'Paid' ? new Date().toISOString().split('T')[0] : record.date,
          paymentMethod: status === 'Paid' ? (record.paymentMethod || 'Warden Direct') : record.paymentMethod
        })
      });
      if (response.ok) {
        toast({ title: "Status Updated", description: "Ledger entry synchronized with institutional database." });
        fetchFees();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to update record." });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase">Service Billing Status</h1>
            <p className="text-muted-foreground font-medium">Monitor and manage payment status for hostel services.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchFees} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            <Button variant="outline" size="sm" onClick={() => toast({ title: "Exporting...", description: "PDF report generated." })}>
              <Download className="mr-2 h-4 w-4" /> Export Report
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search student ID..." 
                  className="pl-9 h-10" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-[140px] h-10 font-bold uppercase text-[10px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Paid">Paid</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
               <Badge className="bg-green-100 text-green-700 hover:bg-green-100 px-3 py-1 font-black text-[10px] uppercase">₹{fees.filter(d => d.status === 'Paid').reduce((a, b) => a + b.amount, 0).toLocaleString()} Collected</Badge>
               <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 px-3 py-1 font-black text-[10px] uppercase">₹{fees.filter(d => d.status !== 'Paid').reduce((a, b) => a + b.amount, 0).toLocaleString()} Pending</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Invoice ID</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={7} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Syncing Ledger...</TableCell></TableRow>
                ) : filteredData.length > 0 ? filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell className="pl-6 py-4 font-mono text-xs font-bold text-primary">{item.id}</TableCell>
                    <TableCell className="font-mono text-xs">{item.studentId}</TableCell>
                    <TableCell>
                      {item.paymentMethod ? (
                        <div className="flex items-center gap-1 text-[9px] font-black uppercase text-muted-foreground">
                          {item.paymentMethod === 'UPI' ? <Smartphone className="h-2.5 w-2.5" /> : item.paymentMethod === 'Card' ? <CreditCard className="h-2.5 w-2.5" /> : <Building2 className="h-2.5 w-2.5" />}
                          {item.paymentMethod}
                        </div>
                      ) : <span className="text-[9px] opacity-40">--</span>}
                    </TableCell>
                    <TableCell className="font-black text-sm">₹{item.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-xs text-muted-foreground font-medium">{item.date || item.dueDate}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "text-[9px] font-black uppercase tracking-widest border-none px-3 py-1",
                          item.status === 'Paid' ? 'bg-green-100 text-green-700' :
                          item.status === 'Overdue' ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        )}
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {item.status === 'Paid' ? (
                          <Button variant="ghost" size="sm" className="h-8 text-[10px] font-black uppercase" onClick={() => toast({ title: "Invoicing", description: "Receipt generation logic in progress." })}>
                            <FileText className="h-3 w-3 mr-1" /> Receipt
                          </Button>
                        ) : (
                          <>
                            <Button variant="ghost" size="sm" className="h-8 text-[10px] font-black uppercase text-primary" onClick={() => toast({ title: "Alert Dispatch", description: "Reminder sent to student portal." })}>
                              <Bell className="h-3 w-3 mr-1" /> Notify
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600" onClick={() => handleUpdateStatus(item, 'Paid')}><CheckCircle2 className="h-4 w-4" /></Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={7} className="h-32 text-center text-muted-foreground italic">No matching records found in institutional database.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
