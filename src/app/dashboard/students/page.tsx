
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, UserPlus, MoreVertical, CheckCircle2, Loader2, FileUp, Database, AlertCircle } from 'lucide-react';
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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useCollection } from '@/firebase';
import { collection, doc, setDoc, writeBatch, query, orderBy, limit } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { User } from '@/lib/types';
import { mockStudentData } from '@/ai/flows/student-erp-data-query-chatbot-flow';

export default function StudentRecordsPage() {
  const { toast } = useToast();
  const db = useFirestore();
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [isAddOpen, setIsAddOpen] = React.useState(false);
  const [isBulkOpen, setIsBulkOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [bulkData, setBulkData] = React.useState('');

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setCurrentUser(JSON.parse(storedUser));
  }, []);

  const studentsQuery = React.useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'students'), orderBy('name', 'asc'), limit(100));
  }, [db]);

  const { data: students, loading, error } = useCollection(studentsQuery);

  // Form State
  const [formData, setFormData] = React.useState({
    id: '',
    name: '',
    department: '',
    contact: '',
    hasHostel: false,
    hasTransport: false
  });

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;

    if (students?.find(s => s.id === formData.id)) {
      toast({
        variant: "destructive",
        title: "Duplicate ID",
        description: "A student with this Institutional ID already exists."
      });
      return;
    }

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
      },
      createdAt: new Date().toISOString()
    };

    const studentRef = doc(db, 'students', formData.id);

    setDoc(studentRef, studentData)
      .then(() => {
        toast({
          title: "Student Onboarded",
          description: `${formData.name} is now registered for campus services.`,
        });
        setFormData({ id: '', name: '', department: '', contact: '', hasHostel: false, hasTransport: false });
        setIsAddOpen(false);
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: studentRef.path,
          operation: 'create',
          requestResourceData: studentData,
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => setIsSubmitting(false));
  };

  const seedSampleData = async () => {
    if (!db) return;
    setIsSubmitting(true);
    const batch = writeBatch(db);
    
    const sampleStudents = [
      { id: 'student-123', name: 'Bobby', department: 'B.Tech CS', contact: '+91-9876543210', services: { hostel: false, transport: true, fees: true } },
      { id: 'student-456', name: 'Mike', department: 'B.Sc Physics', contact: '+91-8765432109', services: { hostel: true, transport: false, fees: true } },
      { id: 'student-789', name: 'Sarah', department: 'MBA Marketing', contact: '+91-7654321098', services: { hostel: true, transport: true, fees: true } },
    ];

    sampleStudents.forEach(s => {
      const ref = doc(db, 'students', s.id);
      batch.set(ref, {
        ...s,
        email: `${s.id}@uninexus.edu`,
        status: 'Active',
        createdAt: new Date().toISOString()
      });
    });

    try {
      await batch.commit();
      toast({ title: "Database Seeded", description: "Sample student records have been created." });
    } catch (e) {
      toast({ variant: "destructive", title: "Seeding Failed", description: "Could not initialize database." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBulkAdd = async () => {
    if (!db || !bulkData.trim()) return;
    setIsSubmitting(true);

    try {
      const lines = bulkData.trim().split('\n');
      const batch = writeBatch(db);
      let count = 0;

      for (const line of lines) {
        const [id, name, dept] = line.split(',').map(s => s.trim());
        if (!id || !name || !dept) continue;

        const studentRef = doc(db, 'students', id);
        const studentData = {
          id,
          name,
          department: dept,
          contact: 'N/A',
          email: `${id.toLowerCase()}@uninexus.edu`,
          status: 'Active',
          services: { hostel: false, transport: false, fees: true },
          createdAt: new Date().toISOString()
        };
        batch.set(studentRef, studentData);
        count++;
      }

      await batch.commit();
      toast({
        title: "Bulk Onboarding Success",
        description: `Successfully registered ${count} students in the central database.`,
      });
      setIsBulkOpen(false);
      setBulkData('');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Bulk Upload Failed",
        description: error.message || "An error occurred during batch processing."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredStudents = (students || []).filter(s => 
    s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.id?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Student Records</h1>
            <p className="text-muted-foreground font-medium text-sm">Onboard students and manage service eligibility (No Academic Data).</p>
          </div>
          
          <div className="flex gap-2">
            {currentUser?.role === 'Super Admin' && students?.length === 0 && !loading && (
              <Button variant="outline" onClick={seedSampleData} disabled={isSubmitting} className="border-primary text-primary hover:bg-primary/5">
                <Database className="mr-2 h-4 w-4" /> Seed Sample Data
              </Button>
            )}

            {currentUser?.role === 'Super Admin' && (
              <Dialog open={isBulkOpen} onOpenChange={setIsBulkOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline"><FileUp className="mr-2 h-4 w-4" /> Bulk Add</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Bulk Student Onboarding</DialogTitle>
                    <DialogDescription>Paste student data in CSV format (ID, Name, Department) one per line.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="bulk">Data Input</Label>
                      <Textarea 
                        id="bulk" 
                        placeholder="student-001, John Doe, CS&#10;student-002, Jane Smith, ME" 
                        className="min-h-[200px] font-mono text-xs"
                        value={bulkData}
                        onChange={(e) => setBulkData(e.target.value)}
                      />
                    </div>
                    <DialogFooter>
                      <Button onClick={handleBulkAdd} className="w-full" disabled={isSubmitting || !bulkData.trim()}>
                        {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</> : "Start Batch Import"}
                      </Button>
                    </DialogFooter>
                  </div>
                </DialogContent>
              </Dialog>
            )}

            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button className="shadow-lg shadow-primary/20"><UserPlus className="mr-2 h-4 w-4" /> Add Student</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Service Onboarding</DialogTitle>
                  <DialogDescription>Create a service-level profile for administrative use.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddStudent} className="space-y-6 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sid">Institutional ID</Label>
                      <Input id="sid" placeholder="e.g., student-999" value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="e.g., Jane Smith" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dept">Department</Label>
                      <Input id="dept" placeholder="e.g., CS" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Contact</Label>
                      <Input id="phone" placeholder="+91-..." value={formData.contact} onChange={(e) => setFormData({...formData, contact: e.target.value})} required />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-xs font-black uppercase text-muted-foreground tracking-widest">Enable Campus Services</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3 p-4 border rounded-xl bg-slate-50/50">
                        <Checkbox id="hostel" checked={formData.hasHostel} onCheckedChange={(checked) => setFormData({...formData, hasHostel: !!checked})} />
                        <Label htmlFor="hostel" className="text-sm font-bold cursor-pointer">Hostel</Label>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-xl bg-slate-50/50">
                        <Checkbox id="transport" checked={formData.hasTransport} onCheckedChange={(checked) => setFormData({...formData, hasTransport: !!checked})} />
                        <Label htmlFor="transport" className="text-sm font-bold cursor-pointer">Transport</Label>
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full h-11" disabled={isSubmitting}>
                      {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Registering...</> : "Verify & Enable Profile"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search records..." className="pl-9 h-11" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center gap-3">
            <AlertCircle className="h-5 w-5" />
            <p className="text-sm font-medium">Database connection error. Please ensure Firebase is configured.</p>
          </div>
        )}

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Identity</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Service Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                      <span>Loading Records...</span>
                    </div>
                  </TableCell></TableRow>
                ) : filteredStudents.length > 0 ? filteredStudents.map((student) => (
                  <TableRow key={student.id} className="group hover:bg-slate-50/50">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-primary/5">
                          <AvatarImage src={`https://picsum.photos/seed/${student.id}/50/50`} />
                          <AvatarFallback>{student.name?.[0] || '?'}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-bold">{student.name}</span>
                          <span className="text-[10px] text-muted-foreground font-mono uppercase">ID: {student.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{student.department}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {student.services?.hostel && <div className="h-2 w-2 rounded-full bg-blue-500" title="Hostel Active" />}
                        {student.services?.transport && <div className="h-2 w-2 rounded-full bg-amber-500" title="Transport Active" />}
                        <div className="h-2 w-2 rounded-full bg-green-500" title="System Active" />
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={4} className="h-32 text-center text-muted-foreground py-12">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="h-8 w-8 opacity-20" />
                      <p>No records found in the database.</p>
                      {currentUser?.role === 'Super Admin' && (
                        <Button variant="link" onClick={seedSampleData} className="text-xs">Seed Sample Data</Button>
                      )}
                    </div>
                  </TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
