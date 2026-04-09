
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Download, 
  Filter, 
  CreditCard, 
  AlertCircle, 
  FileText, 
  RefreshCcw, 
  Loader2, 
  MoreVertical, 
  CheckCircle,
  Smartphone,
  Building2,
  Calendar
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { StatCard } from '@/components/dashboard/stat-card';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function OfficeFeesPage() {
  const { toast } = useToast();
  const [fees, setFees] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState<'all' | 'Paid' | 'Pending'>('all');

  const fetchFees = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/fee_records?t=' + Date.now());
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

  const handleUpdateStatus = async (record: any, newStatus: string) => {
    try {
      const response = await fetch('/api/data/fee_records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...record, 
          status: newStatus,
          date: newStatus === 'Paid' ? new Date().toISOString().split('T')[0] : record.date,
          paymentMethod: newStatus === 'Paid' ? (record.paymentMethod || 'Manual Override') : record.paymentMethod
        })
      });
      if (response.ok) {
        toast({ title: "Status Updated", description: `Record ${record.id} set to ${newStatus}.` });
        fetchFees();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Update failed." });
    }
  };

  const handleExportCSV = () => {
    if (filteredRecords.length === 0) {
      toast({ variant: "destructive", title: "Export Failed", description: "No data available to export." });
      return;
    }

    const headers = ["Record ID", "Student ID", "Type", "Amount", "Status", "Date"];
    const rows = filteredRecords.map(f => [
      f.id,
      f.studentId,
      f.type,
      f.amount,
      f.status,
      f.date || f.dueDate
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `institutional_fee_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({ title: "Export Complete", description: "CSV report generated and downloaded." });
  };

  const handleExportPDF = () => {
    toast({ title: "Generating PDF", description: "Preparing institutional report node for print." });
    setTimeout(() => {
      window.print();
    }, 1000);
  };

  const filteredRecords = fees.filter(f => {
    const searchLower = search.toLowerCase();
    const matchesSearch = (
      (f.studentId?.toLowerCase().includes(searchLower)) || 
      (f.id?.toLowerCase().includes(searchLower)) ||
      (f.type?.toLowerCase().includes(searchLower))
    );
    const matchesFilter = filterStatus === 'all' || f.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const totalCollected = fees.filter(f => f.status === 'Paid').reduce((sum, f) => sum + (f.amount || 0), 0);
  const totalPending = fees.filter(f => f.status !== 'Paid').reduce((sum, f) => sum + (f.amount || 0), 0);

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500 print:p-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary uppercase">Fee Monitoring</h1>
            <p className="text-muted-foreground font-medium">Real-time financial status and collection audit logs.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleExportCSV}><Download className="mr-2 h-4 w-4" /> CSV</Button>
            <Button variant="outline" size="sm" onClick={handleExportPDF}><FileText className="mr-2 h-4 w-4" /> PDF</Button>
            <Button variant="outline" size="icon" onClick={fetchFees} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:hidden">
          <StatCard label="Total Collected" value={`₹${totalCollected.toLocaleString()}`} icon={CheckCircle} className="bg-green-50 border-b-4 border-b-green-500" />
          <StatCard label="Pending Dues" value={`₹${totalPending.toLocaleString()}`} icon={AlertCircle} className="bg-amber-50 border-b-4 border-b-amber-500" />
        </div>

        <Card className="border-none shadow-sm print:shadow-none print:border">
          <CardHeader className="flex flex-col md:flex-row items-center justify-between gap-4 border-b pb-6 print:pb-2">
            <div className="relative w-full md:w-64 print:hidden">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search student ID..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="hidden print:block text-center w-full">
              <h2 className="text-xl font-black uppercase">Institutional Fee Audit Report</h2>
              <p className="text-xs text-muted-foreground">Generated on {new Date().toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-2 print:hidden">
              {['all', 'Paid', 'Pending'].map((s) => (
                <Badge 
                  key={s}
                  variant={filterStatus === s ? 'default' : 'outline'} 
                  className="text-[10px] font-black uppercase tracking-widest cursor-pointer px-3" 
                  onClick={() => setFilterStatus(s as any)}
                >
                  {s}
                </Badge>
              ))}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Record ID</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Segment & Method</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Settlement Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6 print:hidden">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={7} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing Ledger...</TableCell></TableRow>
                ) : filteredRecords.length > 0 ? filteredRecords.map((f: any) => (
                  <TableRow key={f.id} className="group hover:bg-slate-50 transition-colors">
                    <TableCell className="pl-6 font-mono text-xs font-bold">{f.id}</TableCell>
                    <TableCell className="font-mono text-xs">{f.studentId}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-xs uppercase">{f.type}</span>
                        {f.paymentMethod && (
                          <div className="flex items-center gap-1 text-[9px] font-black text-muted-foreground uppercase mt-0.5">
                            {f.paymentMethod === 'UPI' ? <Smartphone className="h-2.5 w-2.5" /> : f.paymentMethod === 'Card' || f.paymentMethod === 'Bank Transfer' ? <Building2 className="h-2.5 w-2.5" /> : <Building2 className="h-2.5 w-2.5" />}
                            {f.paymentMethod}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-black text-sm">₹{f.amount?.toLocaleString()}</TableCell>
                    <TableCell className="text-muted-foreground text-xs font-medium">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {f.date || f.dueDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline"
                        className={cn(
                          "px-3 py-1 border-none shadow-sm font-black text-[9px] uppercase tracking-widest",
                          f.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        )}
                      >
                        {f.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6 print:hidden">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 rounded-xl p-2">
                          <DropdownMenuItem onClick={() => toast({ title: "Receipt Generated", description: `Pushing invoice ${f.id} to print node.` })}>
                            <FileText className="mr-2 h-4 w-4" /> Print Receipt
                          </DropdownMenuItem>
                          {f.status !== 'Paid' && (
                            <DropdownMenuItem onClick={() => handleUpdateStatus(f, 'Paid')} className="text-green-600 font-bold">
                              <CheckCircle className="mr-2 h-4 w-4" /> Manual Reconcile
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={7} className="h-32 text-center text-muted-foreground italic">No financial records detected in current query.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
