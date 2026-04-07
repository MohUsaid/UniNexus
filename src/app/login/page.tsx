"use client"

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { GraduationCap, ShieldCheck, User as UserIcon, ArrowRight, Loader2, Briefcase, Home, Bus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [institutionalId, setInstitutionalId] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e?: React.FormEvent, customUser?: string) => {
    if (e) e.preventDefault();
    setIsLoading(true);

    const loginId = customUser || institutionalId.trim();
    const loginPassword = customUser ? 'pass123' : password;

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginId, password: loginPassword })
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('user', JSON.stringify(data.user));
        toast({
          title: "Login Successful",
          description: `Accessing ${data.user.role} workspace...`,
        });
        router.push(`/dashboard`);
      } else {
        toast({
          variant: "destructive",
          title: "Authentication Failed",
          description: data.message || "Invalid credentials.",
        });
        setIsLoading(false);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "Failed to communicate with authentication API.",
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-50 animate-in fade-in duration-500">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="bg-primary p-4 rounded-2xl shadow-lg shadow-primary/20 transition-transform hover:scale-105">
              < GraduationCap className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-primary font-headline uppercase">
            UniNexus AI
          </h1>
          <p className="text-muted-foreground font-medium text-xs uppercase tracking-widest">
            Integrated Student ERP Platform
          </p>
        </div>

        <Card className="border-none shadow-2xl rounded-3xl overflow-hidden bg-white">
          <CardHeader className="pb-4 pt-8 text-center bg-slate-50/50 border-b">
            <CardTitle className="text-xl font-bold">Portal Access</CardTitle>
            <CardDescription className="text-xs">
              Identify your node to access the workspace.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-6 px-8 pt-8 pb-10">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="id" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                    Institutional ID / Name
                  </Label>
                  <div className="relative group">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input 
                      id="id" 
                      placeholder="Username or Name" 
                      className="pl-12 h-12 bg-slate-50 border-slate-100 focus:bg-white focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all"
                      value={institutionalId}
                      onChange={(e) => setInstitutionalId(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Security Key
                    </Label>
                    <button type="button" className="text-[10px] font-bold text-primary hover:underline">Recovery</button>
                  </div>
                  <div className="relative group">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-12 h-12 bg-slate-50 border-slate-100 focus:bg-white focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full h-12 font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 bg-primary hover:scale-[1.02] active:scale-95 transition-all" disabled={isLoading}>
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Authorizing...</> : "Sign In"}
                </Button>
              </div>

              <div className="space-y-4 pt-4">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                  <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-white px-3 text-muted-foreground font-bold">Fast-Track Access</span></div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="text-[9px] h-10 rounded-xl flex items-center justify-start px-3 bg-slate-50 hover:bg-slate-100 border-slate-100 transition-all group"
                    onClick={() => handleLogin(undefined, 'mac_allister')}
                    disabled={isLoading}
                  >
                    <ArrowRight className="mr-1.5 h-2 w-2 text-primary group-hover:translate-x-1 transition-transform" />
                    <span className="font-bold">Student Node</span>
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="text-[9px] h-10 rounded-xl flex items-center justify-start px-3 bg-slate-50 hover:bg-slate-100 border-slate-100 transition-all group"
                    onClick={() => handleLogin(undefined, 'offadmin')}
                    disabled={isLoading}
                  >
                    <Briefcase className="mr-1.5 h-3 w-3 text-primary group-hover:scale-110 transition-transform" />
                    <span className="font-bold">Office Node</span>
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="text-[9px] h-10 rounded-xl flex items-center justify-start px-3 bg-slate-50 hover:bg-slate-100 border-slate-100 transition-all group"
                    onClick={() => handleLogin(undefined, 'hostadmin')}
                    disabled={isLoading}
                  >
                    <Home className="mr-1.5 h-3 w-3 text-primary group-hover:scale-110 transition-transform" />
                    <span className="font-bold">Hostel Node</span>
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="text-[9px] h-10 rounded-xl flex items-center justify-start px-3 bg-slate-50 hover:bg-slate-100 border-slate-100 transition-all group"
                    onClick={() => handleLogin(undefined, 'tranadmin')}
                    disabled={isLoading}
                  >
                    <Bus className="mr-1.5 h-3 w-3 text-primary group-hover:scale-110 transition-transform" />
                    <span className="font-bold">Transport Node</span>
                  </Button>
                </div>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="sm" 
                  className="w-full text-[9px] font-black uppercase tracking-widest h-9 text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => handleLogin(undefined, 'superadmin')}
                  disabled={isLoading}
                >
                  <ShieldCheck className="mr-2 h-3 w-3" /> Root System Access
                </Button>
              </div>
            </CardContent>
          </form>
        </Card>

        <div className="text-center opacity-30">
          <p className="text-[9px] font-bold text-slate-900 uppercase tracking-[0.3em]">
            © 2024 UniNexus AI Academic Systems
          </p>
        </div>
      </div>
    </div>
  );
}
