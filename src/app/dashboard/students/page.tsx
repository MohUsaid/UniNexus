
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, UserPlus, MoreVertical, Loader2, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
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
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

export default function StudentRecordsPage() {
  const { toast } = useToast();
  const [students, setStudents] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isAddOpen, setIsAddOpen] = React.useState(false);

  // Form State
  const [formData, setFormData] = React.useState({
    id: '',
    name: '',
    department: '',
    contact: '',
    hasHostel: false,
    hasTransport: false
  });

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/students');
      const data = await response.json();
      setStudents(data);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch student records." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const studentData = {
      id: formData.id,
      name: formData.name,
      department: formData.department,
      contact: formData.contact,
      email: `${formData.id.toLowerCase()}@uninexus.edu`,
      status: 'Active',
      services: {
        hostel: formData.hasHostel,
        transport: formData.hasTransport,
        fees: true
      }
    };

    try {
      const response = await fetch('/api/data/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });

      const result = await response.json();

      if (result.success) {
        toast({ title: "API Call Successful", description: `${formData.name} processed via server-side endpoint.` });
        setIsAddOpen(false);
        setFormData({ id: '', name: '', department: '', contact: '', hasHostel: false, hasTransport: false });
        // In this dynamic mock, we manually add to local state to show result immediately
        setStudents(prev => [...prev, studentData]);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not persist student record." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredStudents = students.filter(s => 
    s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.id?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Dynamic Student Records</h1>
            <p className="text-muted-foreground text-sm">Every action here triggers a call to the dynamic API abstraction layer.</p>
          </div>
          
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="shadow-lg shadow-primary/20"><UserPlus className="mr-2 h-4 w-4" /> Add Student (API)</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Register Student via API</DialogTitle>
                <DialogDescription>Submit data to the central JSON-backed endpoint.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddStudent} className="space-y-6 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>ID</Label>
                    <Input value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Name</Label>
                    <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                  </div>
                </div>
                <div className="space-y-4">
                  <Label className="text-xs font-black uppercase text-muted-foreground tracking-widest">Enable Services</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3 p-4 border rounded-xl bg-slate-50">
                      <Checkbox id="hostel" checked={formData.hasHostel} onCheckedChange={(c) => setFormData({...formData, hasHostel: !!c})} />
                      <Label htmlFor="hostel" className="font-bold">Hostel</Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-xl bg-slate-50">
                      <Checkbox id="transport" checked={formData.hasTransport} onCheckedChange={(c) => setFormData({...formData, hasTransport: !!c})} />
                      <Label htmlFor="transport" className="font-bold">Transport</Label>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full h-11" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                    Trigger API POST Request
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search via API..." className="pl-10 h-12" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Identity (From API)</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Services</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={4} className="h-32 text-center text-muted-foreground uppercase text-[10px] font-black tracking-widest">Fetching from Endpoint...</TableCell></TableRow>
                ) : filteredStudents.map((student) => (
                  <TableRow key={student.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={`https://picsum.photos/seed/${student.id}/50/50`} />
                          <AvatarFallback>{student.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-bold">{student.name}</span>
                          <span className="text-[10px] text-muted-foreground font-mono">{student.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{student.department}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {student.services?.hostel && <div className="h-2 w-2 rounded-full bg-blue-500" />}
                        {student.services?.transport && <div className="h-2 w-2 rounded-full bg-amber-500" />}
                        <div className="h-2 w-2 rounded-full bg-green-500" />
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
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
