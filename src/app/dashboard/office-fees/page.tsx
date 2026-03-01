
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, Download, Filter, CreditCard, AlertCircle, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { StatCard } from '@/components/dashboard/stat-card';
import { useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

export default function OfficeFeesPage() {
  const db = useFirestore();
  const [search, setSearch] = React.useState('');
  
  const feesQuery = React.useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'fee_records'), orderBy('studentId', 'asc'));
  }, [db]);

  const { data: fees, loading } = useCollection(feesQuery);

  const mockFees = [
    { id: 'F-101', student: 'Bobby', type: 'Tuition', amount: 15000, status: 'Paid', date: '2024-08-01' },
    { id: 'F-102', student: 'Mike', type: 'Hostel', amount: 5000, status: 'Pending', date: '2024-09-15' },
    { id: 'F-103', student: 'Sarah', type: 'Transport', amount: 2500, status: 'Overdue', date: '2024-08-20' },
  ];

  const records = fees && fees.length > 0 ? fees : mockFees;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Fee Monitoring</h1>
            <p className="text-muted-foreground">Real-time financial status across campus services.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline"><Download className="mr-2 h-4 w-4" /> CSV</Button>
            <Button variant="outline"><Download className="mr-2 h-4 w-4" /> PDF</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Total Collected" value="₹12.4L" icon={CreditCard} />
          <StatCard label="Pending Dues" value="₹4.2L" icon={AlertCircle} className="bg-amber-50" />
          <StatCard label="Defaulters" value="08" icon={AlertCircle} className="bg-destructive/5" />
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="relative w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search student or ID..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Button variant="outline" size="sm"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Record ID</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((f: any) => (
                  <TableRow key={f.id || f.studentId}>
                    <TableCell className="pl-6 font-mono text-xs font-bold">{f.id || 'N/A'}</TableCell>
                    <TableCell className="font-medium">{f.student || f.studentId || 'Unknown'}</TableCell>
                    <TableCell>{f.type}</TableCell>
                    <TableCell>₹{f.amount?.toLocaleString()}</TableCell>
                    <TableCell>{f.date || f.dueDate}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline"
                        className={
                          f.status === 'Paid' ? 'bg-green-100 text-green-700' :
                          f.status === 'Overdue' ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        }
                      >
                        {f.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="sm"><FileText className="h-4 w-4 mr-2" /> Receipt</Button>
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
