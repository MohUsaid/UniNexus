
"use client"

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserPlus, Shield, MoreHorizontal, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { mockUsers } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/select';
import { User, Role } from '@/lib/types';

export default function UsersManagementPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [users, setUsers] = React.useState<User[]>(mockUsers);
  const [isUpdating, setIsUpdating] = React.useState<string | null>(null);

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    const parsed = JSON.parse(storedUser) as User;
    setCurrentUser(parsed);

    // Strict redirect if not Super Admin
    if (parsed.role !== 'Super Admin') {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "You do not have administrative privileges to manage roles.",
      });
      router.push('/dashboard');
    }
  }, [router, toast]);

  if (!currentUser || currentUser.role !== 'Super Admin') {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
          <AlertTriangle className="h-12 w-12 text-destructive" />
          <h2 className="text-2xl font-bold">Unauthorized Access</h2>
          <p className="text-muted-foreground">This panel is restricted to System Administrators only.</p>
          <Button onClick={() => router.push('/dashboard')}>Return to Dashboard</Button>
        </div>
      </DashboardLayout>
    );
  }

  const handleRoleChange = (userId: string, newRole: Role) => {
    setIsUpdating(userId);
    
    // Simulate API/Firestore update
    setTimeout(() => {
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
      setIsUpdating(null);
      toast({
        title: "Role Updated",
        description: `User role has been successfully changed to ${newRole}.`,
      });
    }, 800);
  };

  const handleAddUser = () => {
    toast({
      title: "Add User",
      description: "User creation module is not available in the demo.",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">User Management</h1>
            <p className="text-muted-foreground font-medium">Super Admin control: Administer platform users and permissions.</p>
          </div>
          <Button onClick={handleAddUser} className="shadow-lg shadow-primary/20">
            <UserPlus className="mr-2 h-4 w-4" /> Add User
          </Button>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Name</TableHead>
                  <TableHead>Username</TableHead>
                  <TableHead>System Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Manage Access</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="group hover:bg-slate-50/50">
                    <TableCell className="pl-6 py-4 font-medium">{user.name}</TableCell>
                    <TableCell className="text-muted-foreground">@{user.username}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="flex items-center gap-1 w-fit bg-primary/5 text-primary border-primary/10">
                        <Shield className="h-3 w-3" /> {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-green-500" />
                        <span className="text-xs font-bold text-green-700">Active</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex items-center justify-end gap-2">
                        {/* Super Admin role cannot be assigned to others for security */}
                        {user.role !== 'Super Admin' ? (
                          <Select 
                            disabled={isUpdating === user.id}
                            onValueChange={(val) => handleRoleChange(user.id, val as Role)}
                            defaultValue={user.role}
                          >
                            <SelectTrigger className="w-[180px] h-9 text-xs">
                              <SelectValue placeholder="Change Role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Student">Student</SelectItem>
                              <SelectItem value="Office Staff">Office Staff</SelectItem>
                              <SelectItem value="Hostel Admin">Hostel Admin</SelectItem>
                              <SelectItem value="Transport Admin">Transport Admin</SelectItem>
                              {/* Option intentionally omitted to prevent creating multiple Super Admins */}
                            </SelectContent>
                          </Select>
                        ) : (
                          <span className="text-[10px] font-black uppercase text-muted-foreground opacity-50 px-3">System Protected</span>
                        )}
                        {isUpdating === user.id && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                      </div>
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
