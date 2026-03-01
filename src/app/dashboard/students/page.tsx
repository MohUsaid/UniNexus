
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, UserPlus, MoreVertical, CheckCircle2, XCircle } from 'lucide-react';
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
import { mockUsers } from '@/lib/mock-data';

export default function StudentRecordsPage() {
  const { toast } = useToast();
  const [students, setStudents] = React.useState<any[]>([]);
  const [isAddOpen, setIsAddOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Form State
  const [formData, setFormData] = React.useState({
    id: '',
    name: '',
    course: '',
    phone: '',
    hasHostel: false,
    hasTransport: false
  });

  React.useEffect(() => {
    // Load initial students from mock data and local storage
    const initialStudents = mockUsers.filter(u => u.role === 'Student');
    const storedAdded = localStorage.getItem('added_students');
    const extraStudents = storedAdded ? JSON.parse(storedAdded) : [];
    setStudents([...initialStudents, ...extraStudents]);
  }, []);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if student ID already exists
    if (students.find(s => s.id === formData.id)) {
      toast({
        variant: "destructive",
        title: "Duplicate ID",
        description: "A student with this Institutional ID already exists."
      });
      return;
    }

    const newStudent = {
      id: formData.id,
      name: formData.name,
      username: formData.id.toLowerCase().replace('-', '_'),
      role: 'Student',
      course: formData.course,
      email: `${formData.id.toLowerCase()}@uninexus.edu`,
      phone: formData.phone,
      hasHostel: formData.hasHostel,
      hasTransport: formData.hasTransport
    };

    // Update state and persistence
    const updatedList = [...students, newStudent];
    setStudents(updatedList);
    
    // In a real app, this would be a database write
    const storedAdded = localStorage.getItem('added_students');
    const extraStudents = storedAdded ? JSON.parse(storedAdded) : [];
    localStorage.setItem('added_students', JSON.stringify([...extraStudents, newStudent]));

    toast({
      title: "Student Onboarded",
      description: `${formData.name} has been enabled for ${formData.hasHostel ? 'Hostel' : ''} ${formData.hasHostel && formData.hasTransport ? '&' : ''} ${formData.hasTransport ? 'Transport' : ''} services.`
    });

    // Reset and close
    setFormData({ id: '', name: '', course: '', phone: '', hasHostel: false, hasTransport: false });
    setIsAddOpen(false);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Student Records</h1>
            <p className="text-muted-foreground font-medium text-sm">Onboard students and manage campus service eligibility.</p>
          </div>
          
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="shadow-lg shadow-primary/20"><UserPlus className="mr-2 h-4 w-4" /> Add Student (Service)</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Onboard New Student</DialogTitle>
                <DialogDescription>Enter institutional details to enable campus services for the student.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddStudent} className="space-y-6 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sid">Student ID / Application ID</Label>
                    <Input 
                      id="sid" 
                      placeholder="e.g., student-999" 
                      value={formData.id}
                      onChange={(e) => setFormData({...formData, id: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      placeholder="e.g., Jane Smith" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dept">Department / Course</Label>
                    <Input 
                      id="dept" 
                      placeholder="e.g., B.Tech IT" 
                      value={formData.course}
                      onChange={(e) => setFormData({...formData, course: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Contact Number</Label>
                    <Input 
                      id="phone" 
                      placeholder="+91-0000000000" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-xs font-black uppercase text-muted-foreground tracking-widest">Enable Campus Services</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3 p-4 border rounded-xl bg-slate-50/50">
                      <Checkbox 
                        id="hostel" 
                        checked={formData.hasHostel} 
                        onCheckedChange={(checked) => setFormData({...formData, hasHostel: !!checked})} 
                      />
                      <Label htmlFor="hostel" className="text-sm font-bold cursor-pointer">Hostel Facility</Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-xl bg-slate-50/50">
                      <Checkbox 
                        id="transport" 
                        checked={formData.hasTransport} 
                        onCheckedChange={(checked) => setFormData({...formData, hasTransport: !!checked})} 
                      />
                      <Label htmlFor="transport" className="text-sm font-bold cursor-pointer">Transport Route</Label>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                  <p className="text-[10px] font-bold text-primary leading-relaxed">
                    System Note: Submitting this form will automatically enable the student profile in Fee, Hostel, and Transport modules.
                  </p>
                </div>

                <DialogFooter>
                  <Button type="submit" className="w-full h-11">Verify & Enable Student</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name, ID or email..." 
              className="pl-9 h-11" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6 w-[300px]">Student Identity</TableHead>
                  <TableHead>Course / Dept</TableHead>
                  <TableHead>Services Enabled</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.length > 0 ? filteredStudents.map((student) => (
                  <TableRow key={student.id} className="group transition-colors hover:bg-slate-50/50">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-primary/5 shadow-sm">
                          <AvatarImage src={`https://picsum.photos/seed/${student.id}/50/50`} />
                          <AvatarFallback className="font-bold">{student.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900">{student.name}</span>
                          <span className="text-[10px] text-muted-foreground font-mono font-bold tracking-tight uppercase">ID: {student.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-slate-700">{student.course}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {student.hasHostel !== false && (
                          <div className="h-2 w-2 rounded-full bg-blue-500" title="Hostel Active" />
                        )}
                        {student.hasTransport !== false && (
                          <div className="h-2 w-2 rounded-full bg-amber-500" title="Transport Active" />
                        )}
                        <div className="h-2 w-2 rounded-full bg-green-500" title="Fees Portal Active" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-green-600 font-bold text-[10px] uppercase tracking-wider">
                        <CheckCircle2 className="h-3 w-3" /> Enabled
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary"><MoreVertical className="h-4 w-4" /></Button>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center">
                      <div className="flex flex-col items-center justify-center space-y-2 opacity-40">
                        <Search className="h-8 w-8" />
                        <p className="text-sm font-medium">No student records found matching your search.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
