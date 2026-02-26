
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CreditCard, Download, AlertCircle } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { User } from '@/lib/types';

export default function FeesPage() {
  const [user, setUser] = React.useState<User | null>(null);

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Fee Management</h1>
          <p className="text-muted-foreground">View and manage your academic and service fees.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Total Paid" value="$17,000" icon={CreditCard} />
          <StatCard label="Pending Dues" value="$5,000" icon={AlertCircle} className="bg-amber-50" />
          <StatCard label="Next Due Date" value="Sept 15, 2024" icon={Download} />
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>A detailed list of all your fee payments.</CardDescription>
            </div>
            <Button size="sm" variant="outline"><Download className="mr-2 h-4 w-4" /> Export PDF</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Fee Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Receipt</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-mono text-xs">INV-2024-001</TableCell>
                  <TableCell>Tuition Fee (Sem 1)</TableCell>
                  <TableCell>$15,000</TableCell>
                  <TableCell>Aug 01, 2024</TableCell>
                  <TableCell><Badge className="bg-green-100 text-green-700 hover:bg-green-100">Paid</Badge></TableCell>
                  <TableCell className="text-right"><Button variant="ghost" size="sm">Download</Button></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs">INV-2024-002</TableCell>
                  <TableCell>Transport Fee</TableCell>
                  <TableCell>$2,000</TableCell>
                  <TableCell>Aug 05, 2024</TableCell>
                  <TableCell><Badge className="bg-green-100 text-green-700 hover:bg-green-100">Paid</Badge></TableCell>
                  <TableCell className="text-right"><Button variant="ghost" size="sm">Download</Button></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs">INV-2024-003</TableCell>
                  <TableCell>Hostel Fee</TableCell>
                  <TableCell>$5,000</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell><Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">Pending</Badge></TableCell>
                  <TableCell className="text-right"><Button variant="default" size="sm">Pay Now</Button></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
