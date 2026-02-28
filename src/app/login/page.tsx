
"use client"

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { GraduationCap, ShieldCheck, User as UserIcon, Info, ArrowRight } from 'lucide-react';
import { mockUsers } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

/**
 * @fileOverview Unified login page for the Student ERP.
 * Handles authentication for all user roles (Student, Staff, Admin, Super Admin)
 * using a single, minimal interface. Role detection is performed automatically
 * after successful credential validation.
 */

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

    // Simulate backend authentication logic
    // In a production environment, this would call a secure API endpoint
    // and receive a JWT token and user profile including their role.
    const user = mockUsers.find(u => u.username === loginId || u.id === loginId);
    
    setTimeout(() => {
      if (user && loginPassword === 'password') {
        // Store user data (simulating a session/token)
        localStorage.setItem('user', JSON.stringify(user));
        
        toast({
          title: "Login Successful",
          description: `Accessing your secure workspace...`,
        });

        // Automatic redirection based on role detection
        // Redirection is handled by the unified dashboard route which 
        // renders different views based on the detected role.
        router.push(`/dashboard`);
      } else {
        // Generic error message for security - does not reveal if account exists
        toast({
          variant: "destructive",
          title: "Authentication Failed",
          description: "Invalid credentials. Please try again.",
        });
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 animate-in fade-in duration-700">
      <div className="w-full max-w-md space-y-8">
        {/* Branding Section */}
        <div className="text-center space-y-3">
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

        {/* Unified Login Card */}
        <Card className="border-none shadow-2xl rounded-3xl overflow-hidden bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl font-bold tracking-tight">Sign In</CardTitle>
            <CardDescription className="text-sm">
              Please enter your institutional credentials to continue.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-6">
              {/* Institutional ID Field */}
              <div className="space-y-2">
                <Label htmlFor="id" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Institutional ID
                </Label>
                <div className="relative group">
                  <UserIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                  <Input 
                    id="id" 
                    placeholder="Enter Institutional ID" 
                    className="pl-10 h-11 bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-xl"
                    value={institutionalId}
                    onChange={(e) => setInstitutionalId(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Masked Password Field */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Password
                  </Label>
                </div>
                <div className="relative group">
                  <ShieldCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10 h-11 bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-xl"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="flex justify-end">
                  <Button variant="link" size="sm" className="px-0 h-auto font-bold text-[10px] text-primary uppercase tracking-wider" type="button">
                    Forgot your password?
                  </Button>
                </div>
              </div>

              {/* Demo Notice */}
              <Alert variant="default" className="bg-primary/5 border-primary/10 rounded-2xl py-3">
                <Info className="h-3 w-3 text-primary" />
                <AlertTitle className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Testing Credentials</AlertTitle>
                <AlertDescription className="text-[10px] text-muted-foreground leading-relaxed">
                  Use your username (e.g. <span className="font-bold">john_doe</span>) with password <span className="font-bold">password</span>.
                </AlertDescription>
              </Alert>

              {/* Hidden Demo Quick-Links (Visualized as simple text/icons for demo) */}
              <div className="pt-2 space-y-2">
                <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest text-center">Quick Access Roles</p>
                <div className="grid grid-cols-2 gap-2">
                  {mockUsers.slice(0, 4).map((u) => (
                    <Button 
                      key={u.id}
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      className="text-[10px] h-9 rounded-xl justify-start font-mono bg-white/50 hover:bg-primary/5 transition-colors border-slate-100"
                      onClick={() => handleLogin(undefined, u.username)}
                      disabled={isLoading}
                    >
                      <ArrowRight className="mr-2 h-3 w-3 text-primary opacity-50" />
                      {u.username}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="pb-8">
              <Button type="submit" className="w-full h-12 font-black uppercase tracking-widest rounded-2xl shadow-lg shadow-primary/20" disabled={isLoading}>
                {isLoading ? "Validating..." : "Sign In to Portal"}
              </Button>
            </CardFooter>
          </form>
        </Card>

        {/* Footer info */}
        <div className="text-center space-y-1">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            © 2024 UniNexus AI Academic Systems
          </p>
          <p className="text-[10px] text-muted-foreground/60 italic">
            Integrated Security • Automated Role Detection v3.2
          </p>
        </div>
      </div>
    </div>
  );
}
