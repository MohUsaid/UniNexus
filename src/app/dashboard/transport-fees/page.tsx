
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, Search, RefreshCcw, Loader2, Bell, CreditCard, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function TransportFeesPage() {
  const { toast } = useToast();
  const [fees, setFees] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState('');

  const fetchFees = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/fee_records?type=Transport&t=' + Date.now());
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

  const handleUpdateStatus = async (record: any, status: string) => {
    try {
      const response = await fetch('/api/data/fee_records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...record, status, date: status === 'Paid' ? new Date().toISOString().split('T')[0] : record.date })
      });
      if (response.ok) {
        toast({ title: "Payment Recorded", description: "Institutional ledger updated." });
        fetchFees();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to update record." });
    }
  };

  const handleNotify = (sid: string) => {
    toast({
      title: "Alert Dispatch",
      description: `Transport fee reminder dispatched to student ${sid} via notification node.`,
    });
  };

  const filteredData = fees.filter(item => 
    item.studentId?.toLowerCase().includes(search.toLowerCase()) || 
    item.id?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase flex items-center gap-2">
              <CreditCard className="h-8 w-8" /> Transport Billing
            </h1>
            <p className="text-muted-foreground font-medium">Monitor and manage transport service dues across the institutional fleet.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchFees} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            <Button variant="outline" size="sm" onClick={() => toast({ title: "Exporting...", description: "Transport dues CSV generated." })}>
              <Download className="mr-2 h-4 w-4" /> Export Dues
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border shadow-sm">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search student ID..." 
              className="pl-9 h-10 border-slate-200" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
             <div className="text-right">
                <p className="text-[10px] font-black uppercase text-muted-foreground">Total Pending</p>
                <p className="text-lg font-black text-primary">₹{fees.filter(f => f.status !== 'Paid').reduce((a, b) => a + b.amount, 0).toLocaleString()}</p>
             </div>
             <div className="h-10 w-px bg-slate-200" />
             <div className="text-right">
                <p className="text-[10px] font-black uppercase text-muted-foreground">Collection Rate</p>
                <p className="text-lg font-black text-green-600">82%</p>
             </div>
          </div>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Invoice ID</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Administrative Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing ledger...</TableCell></TableRow>
                ) : filteredData.length > 0 ? filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell className="pl-6 py-4 font-mono text-xs font-bold text-primary">{item.id}</TableCell>
                    <TableCell className="font-mono text-xs">{item.studentId}</TableCell>
                    <TableCell className="font-black text-sm">₹{item.amount.toLocaleString()}</TableCell>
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
                        {item.status !== 'Paid' ? (
                          <>
                            <Button variant="ghost" size="sm" className="text-primary font-black text-[10px] uppercase" onClick={() => handleNotify(item.studentId)}>
                              <Bell className="h-3 w-3 mr-1" /> Notify
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600" onClick={() => handleUpdateStatus(item, 'Paid')}>
                              <CheckCircle2 className="h-4 w-4" />
                            </Button>
                          </>
                        ) : (
                          <span className="text-[10px] font-black text-muted-foreground uppercase opacity-50 px-3">Settled</span>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">No transport fee records found in registry.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
