
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, Search, RefreshCcw, Loader2, Bell } from 'lucide-react';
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

  const filteredData = fees.filter(item => 
    item.studentId?.toLowerCase().includes(search.toLowerCase()) || 
    item.id?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase">Transport Billing</h1>
            <p className="text-muted-foreground font-medium">Monitor and manage transport service dues across the fleet.</p>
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

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search student ID..." 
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
                  <TableHead className="pl-6">Invoice ID</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={6} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing ledger...</TableCell></TableRow>
                ) : filteredData.length > 0 ? filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-slate-50 transition-colors">
                    <TableCell className="pl-6 py-4 font-mono text-xs font-bold">{item.id}</TableCell>
                    <TableCell className="font-mono text-xs">{item.studentId}</TableCell>
                    <TableCell className="font-bold text-sm">₹{item.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.dueDate || item.date}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "text-[10px] font-black uppercase tracking-widest border-none px-3",
                          item.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        )}
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      {item.status !== 'Paid' && (
                        <Button variant="ghost" size="sm" className="text-primary font-bold text-[10px]" onClick={() => toast({ title: "Alert Sent", description: `Reminded ${item.studentId} about transport dues.` })}>
                          <Bell className="h-3 w-3 mr-1" /> Notify
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic">No transport fee records found in registry.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
