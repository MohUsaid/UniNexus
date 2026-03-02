
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Filter, Search, Bell, FileText, Download, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from '@/lib/utils';

const initialData = [
  { id: '1', name: 'John Doe', sid: 'student-456', room: 'B-201', amount: 5000, status: 'Pending', date: 'Sept 15, 2024' },
  { id: '2', name: 'Mike Ross', sid: 'student-202', room: 'B-305', amount: 5000, status: 'Paid', date: 'Aug 20, 2024' },
  { id: '3', name: 'Sarah Connor', sid: 'student-789', room: 'A-102', amount: 5000, status: 'Paid', date: 'Aug 18, 2024' },
  { id: '4', name: 'Emily Blunt', sid: 'student-999', room: 'A-204', amount: 5000, status: 'Overdue', date: 'Aug 01, 2024' },
];

export default function HostelFeesPage() {
  const { toast } = useToast();
  const [data, setData] = React.useState(initialData);
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('all');

  const filteredData = data.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.sid.includes(search);
    const matchesFilter = filter === 'all' || item.status.toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const handleNotify = (name: string) => {
    toast({
      title: "Notification Sent",
      description: `Payment reminder sent to ${name} via email and SMS.`,
    });
  };

  const handleReceipt = (id: string) => {
    toast({
      title: "Generating Receipt",
      description: `Digital receipt for transaction ${id} is being generated.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Hostel Fee Status</h1>
            <p className="text-muted-foreground font-medium">Monitor and manage payment status for hostel services.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => toast({ title: "Exporting...", description: "PDF report is being generated." })}>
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
                  placeholder="Search student or ID..." 
                  className="pl-9 h-10" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-[140px] h-10">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
               <Badge className="bg-green-100 text-green-700 hover:bg-green-100 px-3 py-1">₹{data.filter(d => d.status === 'Paid').reduce((a, b) => a + b.amount, 0).toLocaleString()} Collected</Badge>
               <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 px-3 py-1">₹{data.filter(d => d.status !== 'Paid').reduce((a, b) => a + b.amount, 0).toLocaleString()} Pending</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Student Details</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due/Paid Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.length > 0 ? filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell className="pl-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-sm">{item.name}</span>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase">{item.sid}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-sm">{item.room}</TableCell>
                    <TableCell className="font-bold text-sm">₹{item.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.date}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "text-[10px] font-black uppercase tracking-widest border-none px-3",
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
                          <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold" onClick={() => handleReceipt(item.id)}>
                            <FileText className="h-3 w-3 mr-1" /> Receipt
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold text-primary" onClick={() => handleNotify(item.name)}>
                            <Bell className="h-3 w-3 mr-1" /> Notify
                          </Button>
                        )}
                        <Button variant="ghost" size="icon" className="h-8 w-8"><CheckCircle2 className="h-4 w-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic">
                      No fee records found matching your filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 flex items-center gap-4">
           <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
             <Bell className="h-5 w-5" />
           </div>
           <div className="flex-1">
             <p className="text-xs font-bold">Automated Fee Reminders</p>
             <p className="text-[11px] text-muted-foreground">The system automatically sends email reminders 3 days before the due date.</p>
           </div>
           <Button variant="outline" size="sm" className="text-[10px] font-bold uppercase" onClick={() => toast({ title: "Configuration", description: "Reminder settings opening..." })}>Settings</Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
