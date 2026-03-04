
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
    const loginPassword = customUser ? 'password' : password;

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
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-[#020617] animate-in fade-in duration-1000">
      {/* --- GLASSMORPHISM BACKGROUND START --- */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Base Gradient Layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e1b4b]" />
        
        {/* Large Floating Blobs (Depth) */}
        <div className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[120px] animate-pulse" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[700px] h-[700px] rounded-full bg-indigo-600/10 blur-[140px]" />
        
        {/* Geometric Frosted Glass Elements (3D Feel) */}
        <div className="absolute top-[15%] right-[12%] w-80 h-80 rounded-[60px] bg-white/[0.03] backdrop-blur-3xl border border-white/10 rotate-12 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] animate-bounce duration-[8s]" />
        <div className="absolute bottom-[20%] left-[15%] w-64 h-64 rounded-full bg-white/[0.02] backdrop-blur-2xl border border-white/10 -rotate-12 shadow-inner" />
        
        {/* Subtle Light Reflection Glows */}
        <div className="absolute top-[40%] left-[30%] w-1 h-1 bg-white rounded-full shadow-[0_0_150px_60px_rgba(255,255,255,0.1)]" />
        <div className="absolute bottom-[30%] right-[40%] w-1 h-1 bg-blue-400 rounded-full shadow-[0_0_180px_70px_rgba(96,165,250,0.1)]" />
        
        {/* Fine Grain / Mesh Overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      </div>
      {/* --- GLASSMORPHISM BACKGROUND END --- */}

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-3">
          <div className="flex justify-center mb-2">
            <div className="bg-primary/20 backdrop-blur-2xl p-5 rounded-[2rem] shadow-2xl border border-white/10 transition-transform hover:scale-105 duration-500">
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white font-headline uppercase drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
            UniNexus AI
          </h1>
          <p className="text-blue-200/60 font-medium tracking-[0.2em] text-xs uppercase">
            Integrated Student ERP Platform
          </p>
        </div>

        <Card className="border border-white/10 shadow-2xl rounded-[2.5rem] overflow-hidden bg-white/[0.03] backdrop-blur-2xl text-white">
          <CardHeader className="pb-4 pt-8 text-center">
            <CardTitle className="text-2xl font-bold tracking-tight text-white">Portal Access</CardTitle>
            <CardDescription className="text-sm text-blue-100/40">
              Identify your node to access the workspace.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-8 px-8 pb-10">
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="id" className="text-[10px] font-black uppercase tracking-widest text-blue-100/40 ml-1">
                    Institutional ID
                  </Label>
                  <div className="relative group">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-100/30 group-focus-within:text-white transition-colors" />
                    <Input 
                      id="id" 
                      placeholder="Username or ID" 
                      className="pl-12 h-12 bg-white/[0.05] border-white/10 focus:bg-white/[0.08] focus:border-blue-500/50 rounded-2xl text-white placeholder:text-white/20 transition-all"
                      value={institutionalId}
                      onChange={(e) => setInstitutionalId(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-blue-100/40">
                      Security Key
                    </Label>
                    <button type="button" className="text-[10px] font-bold text-blue-400 hover:text-white transition-colors">Recovery</button>
                  </div>
                  <div className="relative group">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-100/30 group-focus-within:text-white transition-colors" />
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-12 h-12 bg-white/[0.05] border-white/10 focus:bg-white/[0.08] focus:border-blue-500/50 rounded-2xl text-white placeholder:text-white/20 transition-all"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full h-14 font-black uppercase tracking-widest rounded-2xl shadow-xl bg-blue-600 hover:bg-blue-500 text-white border-none transition-all hover:scale-[1.02] active:scale-95" disabled={isLoading}>
                  {isLoading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Authorizing...</> : "Sign In"}
                </Button>
              </div>

              <div className="space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10" /></div>
                  <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-[#0f172a]/50 backdrop-blur-md px-3 text-blue-100/30 font-bold tracking-tighter">Fast-Track Access</span></div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      className="text-[9px] h-12 rounded-2xl flex-col items-start px-4 bg-white/[0.03] hover:bg-white/[0.08] border-white/5 text-white transition-all group"
                      onClick={() => handleLogin(undefined, 'STU-101')}
                      disabled={isLoading}
                    >
                      <div className="flex items-center w-full">
                        <ArrowRight className="mr-1 h-2 w-2 text-blue-400 group-hover:translate-x-1 transition-transform" />
                        <span className="font-bold">Student</span>
                      </div>
                      <span className="text-[7px] text-white/30 uppercase tracking-tighter">Bobby Deol</span>
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      className="text-[9px] h-12 rounded-2xl flex-col items-start px-4 bg-white/[0.03] hover:bg-white/[0.08] border-white/5 text-white transition-all group"
                      onClick={() => handleLogin(undefined, 'office_jane')}
                      disabled={isLoading}
                    >
                      <div className="flex items-center w-full">
                        <Briefcase className="mr-1 h-2 w-2 text-blue-400 group-hover:translate-x-1 transition-transform" />
                        <span className="font-bold">Office</span>
                      </div>
                      <span className="text-[7px] text-white/30 uppercase tracking-tighter">Jane Smith</span>
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      className="text-[9px] h-12 rounded-2xl flex-col items-start px-4 bg-white/[0.03] hover:bg-white/[0.08] border-white/5 text-white transition-all group"
                      onClick={() => handleLogin(undefined, 'hostel_mgr')}
                      disabled={isLoading}
                    >
                      <div className="flex items-center w-full">
                        <Home className="mr-1 h-2 w-2 text-blue-400 group-hover:translate-x-1 transition-transform" />
                        <span className="font-bold">Hostel</span>
                      </div>
                      <span className="text-[7px] text-white/30 uppercase tracking-tighter">Mike Ross</span>
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      className="text-[9px] h-12 rounded-2xl flex-col items-start px-4 bg-white/[0.03] hover:bg-white/[0.08] border-white/5 text-white transition-all group"
                      onClick={() => handleLogin(undefined, 'transport_mgr')}
                      disabled={isLoading}
                    >
                      <div className="flex items-center w-full">
                        <Bus className="mr-1 h-2 w-2 text-blue-400 group-hover:translate-x-1 transition-transform" />
                        <span className="font-bold">Transport</span>
                      </div>
                      <span className="text-[7px] text-white/30 uppercase tracking-tighter">Sarah Connor</span>
                    </Button>
                  </div>

                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="text-[9px] h-12 rounded-2xl flex-col items-center justify-center bg-white/[0.05] hover:bg-blue-600/20 border-white/10 w-full text-white transition-all group"
                    onClick={() => handleLogin(undefined, 'super_admin')}
                    disabled={isLoading}
                  >
                    <div className="flex items-center">
                      <ShieldCheck className="mr-2 h-3 w-3 text-blue-400 group-hover:scale-110 transition-transform" />
                      <span className="font-bold uppercase tracking-widest">Root System Access</span>
                    </div>
                  </Button>
                </div>
              </div>
            </CardContent>
          </form>
        </Card>

        <div className="text-center opacity-30">
          <p className="text-[9px] font-bold text-white uppercase tracking-[0.3em]">
            © 2024 UniNexus AI Academic Systems
          </p>
        </div>
      </div>
    </div>
  );
}
