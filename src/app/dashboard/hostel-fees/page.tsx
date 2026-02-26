
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CreditCard, Filter } from 'lucide-react';

export default function HostelFeesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Hostel Fee Status</h1>
          <p className="text-muted-foreground">Monitor payment status for hostel services.</p>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Fee Collection Overview</CardTitle>
            <Button variant="outline" size="sm"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Student Name</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="pl-6 font-medium">John Doe</TableCell>
                  <TableCell>B-201</TableCell>
                  <TableCell>$5,000</TableCell>
                  <TableCell><Badge variant="outline" className="text-amber-600 border-amber-200">Pending</Badge></TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="sm">Notify</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="pl-6 font-medium">Mike Ross</TableCell>
                  <TableCell>B-305</TableCell>
                  <TableCell>$5,000</TableCell>
                  <TableCell><Badge className="bg-green-100 text-green-700">Paid</Badge></TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="sm">Receipt</Button>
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
