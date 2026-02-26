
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
import { useToast } from '@/hooks/use-toast';

export default function FeesPage() {
  const [user, setUser] = React.useState<User | null>(null);
  const { toast } = useToast();
  const [hostelPaid, setHostelPaid] = React.useState(false);

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) return null;

  const handleDownload = (id: string) => {
    toast({
      title: "Downloading Invoice",
      description: `Invoice ${id} is being downloaded as a PDF.`,
    });
  };

  const handlePay = () => {
    toast({
      title: "Initiating Payment",
      description: "Secure payment window opening...",
    });
    setTimeout(() => {
      setHostelPaid(true);
      toast({
        title: "Payment Successful",
        description: "Your Hostel Fee has been successfully processed.",
      });
    }, 1500);
  };

  const handleExport = () => {
    toast({
      title: "Exporting History",
      description: "Generating your transaction history report...",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Fee Management</h1>
          <p className="text-muted-foreground">View and manage your academic and service fees.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Total Paid" value={hostelPaid ? "$22,000" : "$17,000"} icon={CreditCard} />
          <StatCard label="Pending Dues" value={hostelPaid ? "$0" : "$5,000"} icon={AlertCircle} className={hostelPaid ? "" : "bg-amber-50"} />
          <StatCard label="Next Due Date" value={hostelPaid ? "N/A" : "Sept 15, 2024"} icon={Download} />
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>A detailed list of all your fee payments.</CardDescription>
            </div>
            <Button size="sm" variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4" /> Export PDF</Button>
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
                  <TableCell className="text-right"><Button variant="ghost" size="sm" onClick={() => handleDownload('INV-2024-001')}>Download</Button></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs">INV-2024-002</TableCell>
                  <TableCell>Transport Fee</TableCell>
                  <TableCell>$2,000</TableCell>
                  <TableCell>Aug 05, 2024</TableCell>
                  <TableCell><Badge className="bg-green-100 text-green-700 hover:bg-green-100">Paid</Badge></TableCell>
                  <TableCell className="text-right"><Button variant="ghost" size="sm" onClick={() => handleDownload('INV-2024-002')}>Download</Button></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs">INV-2024-003</TableCell>
                  <TableCell>Hostel Fee</TableCell>
                  <TableCell>$5,000</TableCell>
                  <TableCell>{hostelPaid ? "Sep 05, 2024" : "-"}</TableCell>
                  <TableCell>
                    {hostelPaid ? (
                      <Badge className="bg-green-100 text-green-700">Paid</Badge>
                    ) : (
                      <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">Pending</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {hostelPaid ? (
                      <Button variant="ghost" size="sm" onClick={() => handleDownload('INV-2024-003')}>Download</Button>
                    ) : (
                      <Button variant="default" size="sm" onClick={handlePay}>Pay Now</Button>
                    )}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
