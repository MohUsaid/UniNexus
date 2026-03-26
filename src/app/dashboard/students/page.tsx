"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, UserPlus, MoreVertical, Loader2, RefreshCcw, Edit, Trash2, FileUp, AlertCircle } from 'lucide-react';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function StudentRecordsPage() {
  const { toast } = useToast();
  const [students, setStudents] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isAddOpen, setIsAddOpen] = React.useState(false);
  const [isBulkOpen, setIsBulkOpen] = React.useState(false);
  const [editingStudent, setEditingStudent] = React.useState<any>(null);
  const [bulkData, setBulkData] = React.useState('');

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
      const response = await fetch('/api/data/students?t=' + Date.now());
      const data = await response.json();
      if (Array.isArray(data)) {
        setStudents(data);
      } else {
        setStudents([]);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch student records." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchStudents();
  }, []);

  const handleSaveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const studentData = {
      id: formData.id,
      name: formData.name,
      department: formData.department,
      contact: formData.contact,
      status: "Active",
      email: `${formData.id.toLowerCase()}@uninexus.edu`,
      services: {
        hostel: formData.hasHostel,
        transport: formData.hasTransport,
        fees: true
      }
    };

    // Also update/create in users collection for login access
    const userData = {
      id: formData.id,
      username: formData.id.toLowerCase(),
      name: formData.name,
      role: 'Student'
    };

    try {
      await Promise.all([
        fetch('/api/data/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(studentData)
        }),
        fetch('/api/data/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData)
        })
      ]);

      toast({ title: editingStudent ? "Record Updated" : "Student Registered", description: `${formData.name} processed successfully.` });
      setIsAddOpen(false);
      setEditingStudent(null);
      setFormData({ id: '', name: '', department: '', contact: '', hasHostel: false, hasTransport: false });
      fetchStudents();
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not persist student record." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBulkEnroll = async () => {
    if (!bulkData.trim()) return;
    setIsSubmitting(true);
    
    const lines = bulkData.trim().split('\n');
    let successCount = 0;
    
    try {
      for (const line of lines) {
        const [id, name, dept, contact, hostel, transport] = line.split(',').map(s => s.trim());
        if (!id || !name) continue;

        const studentData = {
          id, name, department: dept, contact, status: "Active",
          email: `${id.toLowerCase()}@uninexus.edu`,
          services: { hostel: hostel === 'true', transport: transport === 'true', fees: true }
        };

        const userData = { id, username: id.toLowerCase(), name, role: 'Student' };

        await Promise.all([
          fetch('/api/data/students', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
          }),
          fetch('/api/data/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
          })
        ]);
        successCount++;
      }

      toast({ title: "Bulk Enrollment Complete", description: `Successfully processed ${successCount} institutional nodes.` });
      setIsBulkOpen(false);
      setBulkData('');
      fetchStudents();
    } catch (e) {
      toast({ variant: "destructive", title: "Bulk Error", description: "Operation partially failed. Check logs." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    
    try {
      const response = await fetch(`/api/data/students?id=${id}`, { method: 'DELETE' });
      if (response.ok) {
        toast({ title: "Record Deleted", description: "Student removed from database." });
        fetchStudents();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to delete student." });
    }
  };

  const handleEdit = (student: any) => {
    setEditingStudent(student);
    setFormData({
      id: student.id,
      name: student.name,
      department: student.department,
      contact: student.contact || '',
      hasHostel: student.services?.hostel || false,
      hasTransport: student.services?.transport || false
    });
    setIsAddOpen(true);
  };

  const filteredStudents = students.filter(s => 
    (s.name?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
    (s.id?.toLowerCase() || "").includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Institutional Student Records</h1>
            <p className="text-muted-foreground text-sm">Centralized repository for all enrolled student data (Persistent API).</p>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchStudents} disabled={loading}>
              <RefreshCcw className={loading ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
            </Button>
            
            <Dialog open={isBulkOpen} onOpenChange={setIsBulkOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="font-bold border-primary/20 hover:bg-primary/5">
                  <FileUp className="mr-2 h-4 w-4" /> Bulk Enrollment
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Bulk Student Enrollment</DialogTitle>
                  <DialogDescription>
                    Paste student data in CSV format. Format: <code className="bg-slate-100 px-1 rounded">ID, Name, Dept, Contact, Hostel(true/false), Transport(true/false)</code>
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <Textarea 
                    placeholder="STU-201, John Doe, B.Tech CS, +91-987, true, false" 
                    className="min-h-[250px] font-mono text-xs" 
                    value={bulkData}
                    onChange={(e) => setBulkData(e.target.value)}
                  />
                  <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-100 rounded-xl text-[10px] font-bold text-amber-800">
                    <AlertCircle className="h-4 w-4" />
                    Each line will be processed as a new institutional node. Ensure data integrity.
                  </div>
                </div>
                <DialogFooter>
                  <Button className="w-full h-11 font-black uppercase tracking-widest" onClick={handleBulkEnroll} disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                    Process Bulk Registry
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog open={isAddOpen} onOpenChange={(open) => {
              setIsAddOpen(open);
              if (!open) {
                setEditingStudent(null);
                setFormData({ id: '', name: '', department: '', contact: '', hasHostel: false, hasTransport: false });
              }
            }}>
              <DialogTrigger asChild>
                <Button className="shadow-lg shadow-primary/20"><UserPlus className="mr-2 h-4 w-4" /> Register Student</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>{editingStudent ? "Edit Student Profile" : "Register New Student"}</DialogTitle>
                  <DialogDescription>
                    {editingStudent ? "Update student details in the institutional database." : "Add a new student profile. This will persist to db.json via the API."}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSaveStudent} className="space-y-6 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Student ID</Label>
                      <Input 
                        value={formData.id} 
                        onChange={(e) => setFormData({...formData, id: e.target.value})} 
                        placeholder="e.g. STU-100" 
                        required 
                        readOnly={!!editingStudent}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Full name" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Department / Course</Label>
                    <Input value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} placeholder="e.g. B.Tech CS" required />
                  </div>
                  <div className="space-y-4">
                    <Label className="text-xs font-black uppercase text-muted-foreground tracking-widest">Enable Services</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3 p-4 border rounded-xl bg-slate-50">
                        <Checkbox id="hostel" checked={formData.hasHostel} onCheckedChange={(c) => setFormData({...formData, hasHostel: !!c})} />
                        <Label htmlFor="hostel" className="font-bold">Hostel Stay</Label>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-xl bg-slate-50">
                        <Checkbox id="transport" checked={formData.hasTransport} onCheckedChange={(c) => setFormData({...formData, hasTransport: !!c})} />
                        <Label htmlFor="transport" className="font-bold">Transport</Label>
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full h-11" disabled={isSubmitting}>
                      {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Saving...</> : editingStudent ? "Update Record" : "Save Record"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search students by name or ID..." className="pl-10 h-12" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Identity</TableHead>
                  <TableHead>Course / Department</TableHead>
                  <TableHead>Active Services</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={4} className="h-32 text-center text-muted-foreground uppercase text-[10px] font-black tracking-widest">Syncing with db.json...</TableCell></TableRow>
                ) : filteredStudents.length > 0 ? filteredStudents.map((student) => (
                  <TableRow key={student.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={`https://picsum.photos/seed/${student.id}/50/50`} />
                          <AvatarFallback>{student.name ? student.name[0] : 'S'}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-bold">{student.name}</span>
                          <span className="text-[10px] text-muted-foreground font-mono">{student.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-xs">{student.department}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {student.services?.hostel && <Badge variant="outline" className="text-[8px] bg-blue-50 text-blue-700 border-none">HOSTEL</Badge>}
                        {student.services?.transport && <Badge variant="outline" className="text-[8px] bg-amber-50 text-amber-700 border-none">BUS</Badge>}
                        {!student.services?.hostel && !student.services?.transport && <span className="text-[10px] text-muted-foreground italic">Day Scholar</span>}
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(student)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(student.id)}>
                            <Trash2 className="mr-2 h-4 w-4" /> Delete Record
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={4} className="h-32 text-center text-muted-foreground">No records found matching search.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}