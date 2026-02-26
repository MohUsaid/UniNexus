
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

export default function LoginPage() {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e?: React.FormEvent, customUser?: string) => {
    if (e) e.preventDefault();
    setIsLoading(true);

    const loginUsername = customUser || username.trim();
    const loginPassword = customUser ? 'password' : password;

    // Mock authentication logic
    const user = mockUsers.find(u => u.username === loginUsername);
    
    setTimeout(() => {
      if (user && loginPassword === 'password') {
        localStorage.setItem('user', JSON.stringify(user));
        toast({
          title: "Login Successful",
          description: `Welcome back, ${user.name}! Accessing ${user.role} dashboard.`,
        });
        router.push(`/dashboard`);
      } else {
        toast({
          variant: "destructive",
          title: "Authentication Failed",
          description: "Invalid username or password. Use 'password' for all demo accounts.",
        });
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="bg-primary p-3 rounded-2xl shadow-lg">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">UniNexus AI</h1>
          <p className="text-muted-foreground">Integrated Student ERP Platform</p>
        </div>

        <Card className="border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl">Sign In</CardTitle>
            <CardDescription>Enter your credentials or use quick login below</CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="username" 
                    placeholder="e.g. john_doe" 
                    className="pl-10"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password">Password</Label>
                  <Button variant="link" size="sm" className="px-0 h-auto font-normal text-xs text-primary" type="button">
                    Forgot password?
                  </Button>
                </div>
                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <Label className="text-xs text-muted-foreground">Quick Login (Testing Only)</Label>
                <div className="grid grid-cols-2 gap-2">
                  {mockUsers.map((u) => (
                    <Button 
                      key={u.id}
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      className="text-[10px] h-8 justify-start font-mono"
                      onClick={() => handleLogin(undefined, u.username)}
                      disabled={isLoading}
                    >
                      <ArrowRight className="mr-1 h-3 w-3" />
                      {u.username}
                    </Button>
                  ))}
                </div>
              </div>

              <Alert variant="default" className="bg-primary/5 border-primary/20">
                <Info className="h-4 w-4 text-primary" />
                <AlertTitle className="text-xs font-bold text-primary">Demo Password: password</AlertTitle>
                <AlertDescription className="text-[10px] text-muted-foreground">
                  The password for all demo accounts is <span className="font-bold">password</span>.
                </AlertDescription>
              </Alert>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full font-semibold" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </CardFooter>
          </form>
        </Card>

        <div className="text-center text-xs text-muted-foreground">
          <p>© 2024 UniNexus AI. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
