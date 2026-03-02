
"use client"

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserPlus, Shield, Loader2, AlertTriangle, Trash2, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, Role } from '@/lib/types';

export default function UsersManagementPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [users, setUsers] = React.useState<User[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isUpdating, setIsUpdating] = React.useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/users?t=' + Date.now());
      const data = await response.json();
      setUsers(data);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch users." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    const parsed = JSON.parse(storedUser) as User;
    setCurrentUser(parsed);

    if (parsed.role !== 'Super Admin') {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Restricted to Super Admin only.",
      });
      router.push('/dashboard');
      return;
    }

    fetchUsers();
  }, [router, toast]);

  const handleRoleChange = async (userId: string, newRole: Role) => {
    if (newRole === 'Super Admin') {
      toast({ variant: "destructive", title: "Action Forbidden", description: "You cannot grant Super Admin privileges via this console." });
      return;
    }

    setIsUpdating(userId);
    try {
      const response = await fetch('/api/data/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: userId, role: newRole })
      });
      if (response.ok) {
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
        toast({ title: "Role Updated", description: `User role successfully changed to ${newRole}.` });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to update role." });
    } finally {
      setIsUpdating(null);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Permanently remove this user?')) return;
    
    try {
      const response = await fetch(`/api/data/users?id=${userId}`, { method: 'DELETE' });
      if (response.ok) {
        setUsers(prev => prev.filter(u => u.id !== userId));
        toast({ title: "User Removed", description: "Account has been deleted from the registry." });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to delete user." });
    }
  };

  if (!currentUser || currentUser.role !== 'Super Admin') {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">System Access Governance</h1>
            <p className="text-muted-foreground font-medium">Manage institutional roles and platform permissions.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchUsers}>
              <RefreshCcw className={loading ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
            </Button>
            <Button className="shadow-lg shadow-primary/20" onClick={() => toast({ title: "Identity Hub", description: "User registration portal opening..." })}>
              <UserPlus className="mr-2 h-4 w-4" /> Add User
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Identified Name</TableHead>
                  <TableHead>Username</TableHead>
                  <TableHead>Platform Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Administrative Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={5} className="h-32 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Syncing Access Control List...</TableCell></TableRow>
                ) : users.map((u) => (
                  <TableRow key={u.id} className="group hover:bg-slate-50/50">
                    <TableCell className="pl-6 py-4 font-bold">{u.name}</TableCell>
                    <TableCell className="text-muted-foreground font-mono text-xs">@{u.username}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="flex items-center gap-1 w-fit bg-primary/5 text-primary border-primary/10">
                        <Shield className="h-3 w-3" /> {u.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-green-600 bg-green-50 border-none text-[10px] font-black uppercase">Active</Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex items-center justify-end gap-2">
                        {u.role !== 'Super Admin' ? (
                          <>
                            <Select 
                              disabled={isUpdating === u.id}
                              onValueChange={(val) => handleRoleChange(u.id, val as Role)}
                              defaultValue={u.role}
                            >
                              <SelectTrigger className="w-[180px] h-9 text-xs font-bold">
                                <SelectValue placeholder="Modify Access" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Student">Student</SelectItem>
                                <SelectItem value="Office Staff">Office Staff</SelectItem>
                                <SelectItem value="Hostel Admin">Hostel Admin</SelectItem>
                                <SelectItem value="Transport Admin">Transport Admin</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button variant="ghost" size="icon" className="text-destructive h-9 w-9" onClick={() => handleDeleteUser(u.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </>
                        ) : (
                          <span className="text-[10px] font-black uppercase text-muted-foreground opacity-50 px-3 tracking-widest">Root Protected</span>
                        )}
                        {isUpdating === u.id && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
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
