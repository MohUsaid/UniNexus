
"use client"

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { GraduationCap, ShieldCheck, User as UserIcon, ArrowRight } from 'lucide-react';
import { mockUsers } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [institutionalId, setInstitutionalId] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e?: React.FormEvent, customUser?: string) => {
    if (e) e.preventDefault();
    setIsLoading(true);

    const loginId = customUser || institutionalId.trim();
    const loginPassword = customUser ? 'password' : password;

    const user = mockUsers.find(u => u.username === loginId || u.id === loginId);
    
    setTimeout(() => {
      if (user && loginPassword === 'password') {
        localStorage.setItem('user', JSON.stringify(user));
        
        toast({
          title: "Login Successful",
          description: `Accessing ${user.role} workspace...`,
        });

        router.push(`/dashboard`);
      } else {
        toast({
          variant: "destructive",
          title: "Authentication Failed",
          description: "Invalid credentials. Please try again.",
        });
        setIsLoading(false);
      }
    }, 800);
  };

  const students = mockUsers.filter(u => u.role === 'Student');
  const moduleAdmins = mockUsers.filter(u => ['Office Staff', 'Hostel Admin', 'Transport Admin'].includes(u.role));
  const superAdmins = mockUsers.filter(u => u.role === 'Super Admin');

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 animate-in fade-in duration-700">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <div className="bg-primary p-4 rounded-3xl shadow-xl shadow-primary/20 transition-transform hover:scale-105">
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-foreground font-headline uppercase">
            UniNexus AI
          </h1>
          <p className="text-muted-foreground font-medium tracking-wide">
            Integrated Student ERP Platform
          </p>
        </div>

        <Card className="border-none shadow-2xl rounded-3xl overflow-hidden bg-white/90 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl font-bold tracking-tight">Portal Access</CardTitle>
            <CardDescription className="text-sm">
              Enter credentials or use the categorized test access below.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="id" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    Institutional ID
                  </Label>
                  <div className="relative group">
                    <UserIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary" />
                    <Input 
                      id="id" 
                      placeholder="Username or ID" 
                      className="pl-10 h-11 bg-slate-50 border-slate-200 focus:bg-white rounded-xl"
                      value={institutionalId}
                      onChange={(e) => setInstitutionalId(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Password
                    </Label>
                    <button type="button" className="text-[10px] font-bold text-primary hover:underline">Forgot Password?</button>
                  </div>
                  <div className="relative group">
                    <ShieldCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary" />
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-10 h-11 bg-slate-50 border-slate-200 focus:bg-white rounded-xl"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full h-11 font-black uppercase tracking-widest rounded-xl shadow-lg shadow-primary/20" disabled={isLoading}>
                  {isLoading ? "Verifying..." : "Sign In"}
                </Button>
              </div>

              <div className="space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                  <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-white px-2 text-muted-foreground font-bold">Quick Test Access</span></div>
                </div>

                <div className="space-y-4">
                  {/* Students Section */}
                  <div className="space-y-2">
                    <p className="text-[9px] font-black uppercase text-primary/60 tracking-wider px-1">Students</p>
                    <div className="grid grid-cols-2 gap-2">
                      {students.map((u) => (
                        <Button 
                          key={u.id}
                          type="button" 
                          variant="outline" 
                          size="sm" 
                          className="text-[9px] h-11 rounded-xl flex-col items-start px-3 bg-white/50 hover:bg-primary/5 transition-colors border-slate-100 group"
                          onClick={() => handleLogin(undefined, u.username)}
                          disabled={isLoading}
                        >
                          <div className="flex items-center w-full">
                            <ArrowRight className="mr-1 h-2 w-2 text-primary opacity-50 group-hover:opacity-100" />
                            <span className="font-bold truncate">{u.name}</span>
                          </div>
                          <span className="text-[7px] opacity-60 uppercase tracking-tighter">
                            {u.username.includes('bobby') ? 'Transport Only' : u.username.includes('mike') ? 'Hostel Only' : 'Hostel & Transport'}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Module Admins Section */}
                  <div className="space-y-2">
                    <p className="text-[9px] font-black uppercase text-primary/60 tracking-wider px-1">Module Admins</p>
                    <div className="grid grid-cols-2 gap-2">
                      {moduleAdmins.map((u) => (
                        <Button 
                          key={u.id}
                          type="button" 
                          variant="outline" 
                          size="sm" 
                          className="text-[9px] h-11 rounded-xl flex-col items-start px-3 bg-white/50 hover:bg-primary/5 transition-colors border-slate-100 group"
                          onClick={() => handleLogin(undefined, u.username)}
                          disabled={isLoading}
                        >
                          <div className="flex items-center w-full">
                            <ArrowRight className="mr-1 h-2 w-2 text-primary opacity-50 group-hover:opacity-100" />
                            <span className="font-bold truncate">{u.name}</span>
                          </div>
                          <span className="text-[7px] opacity-60 uppercase tracking-tighter">
                            {u.role}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Super Admin Section */}
                  <div className="space-y-2">
                    <p className="text-[9px] font-black uppercase text-primary/60 tracking-wider px-1">System Control</p>
                    <div className="grid grid-cols-1">
                      {superAdmins.map((u) => (
                        <Button 
                          key={u.id}
                          type="button" 
                          variant="outline" 
                          size="sm" 
                          className="text-[9px] h-11 rounded-xl flex-col items-center px-3 bg-white/50 hover:bg-primary/5 transition-colors border-slate-100 group"
                          onClick={() => handleLogin(undefined, u.username)}
                          disabled={isLoading}
                        >
                          <div className="flex items-center">
                            <ArrowRight className="mr-1 h-2 w-2 text-primary opacity-50 group-hover:opacity-100" />
                            <span className="font-black truncate tracking-widest uppercase">{u.name}</span>
                          </div>
                          <span className="text-[7px] opacity-60 uppercase tracking-tighter">
                            {u.role}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </form>
        </Card>

        <div className="text-center space-y-1 opacity-60">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            © 2024 UniNexus AI Academic Systems
          </p>
        </div>
      </div>
    </div>
  );
}
