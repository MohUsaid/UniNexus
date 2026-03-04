
"use client"

import * as React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  UserCircle, 
  CreditCard, 
  Home as HomeIcon, 
  Bus, 
  Bell, 
  Settings, 
  LogOut, 
  Users, 
  FileCheck, 
  BarChart3,
  ChevronRight,
  GraduationCap,
  ShieldAlert,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  MessageSquareHeart,
  ClipboardList,
  MessageSquare,
  CalendarDays,
  MapPin
} from 'lucide-react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider, 
  SidebarTrigger,
  SidebarRail,
  SidebarInset
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { User, Role } from '@/lib/types';
import { mockNotifications, studentSpecificData } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const roleMenus: Record<Role, any[]> = {
  'Student': [
    { title: 'Dashboard', icon: LayoutDashboard, url: '/dashboard' },
    { title: 'Campus Services', icon: FileText, url: '/dashboard/services' },
    { title: 'Support & Issues', icon: MessageSquareHeart, url: '/dashboard/grievances' },
    { title: 'Hostel Stay', icon: HomeIcon, url: '/dashboard/hostel' },
    { title: 'Transport', icon: Bus, url: '/dashboard/transport' },
    { title: 'Fees & Billing', icon: CreditCard, url: '/dashboard/fees' },
    { title: 'Profile', icon: UserCircle, url: '/dashboard/profile' },
  ],
  'Office Staff': [
    { title: 'Dashboard', icon: LayoutDashboard, url: '/dashboard' },
    { title: 'Fee Monitoring', icon: CreditCard, url: '/dashboard/office-fees' },
    { title: 'Service Requests', icon: FileText, url: '/dashboard/office-requests' },
    { title: 'Task Inbox', icon: ClipboardList, url: '/dashboard/office-tasks' },
    { title: 'Student Records', icon: Users, url: '/dashboard/students' },
    { title: 'Communications', icon: MessageSquare, url: '/dashboard/office-communications' },
  ],
  'Hostel Admin': [
    { title: 'Dashboard', icon: LayoutDashboard, url: '/dashboard' },
    { title: 'Room Allocations', icon: HomeIcon, url: '/dashboard/hostel-allocations' },
    { title: 'Leave Requests', icon: CalendarDays, url: '/dashboard/hostel-leaves' },
    { title: 'Fee Status', icon: CreditCard, url: '/dashboard/hostel-fees' },
  ],
  'Transport Admin': [
    { title: 'Dashboard', icon: LayoutDashboard, url: '/dashboard' },
    { title: 'Fleet Routes', icon: MapPin, url: '/dashboard/transport-routes' },
    { title: 'Fee Status', icon: CreditCard, url: '/dashboard/transport-fees' },
  ],
  'Super Admin': [
    { title: 'Main Dashboard', icon: LayoutDashboard, url: '/dashboard' },
    { title: 'User Management', icon: ShieldAlert, url: '/dashboard/users' },
    { title: 'Analytics & Reports', icon: BarChart3, url: '/dashboard/reports' },
    { title: 'System Settings', icon: Settings, url: '/dashboard/settings' },
    { title: 'Admissions', icon: FileCheck, url: '/dashboard/applications' },
    { title: 'Student Records', icon: Users, url: '/dashboard/students' },
    { title: 'Room Allocations', icon: HomeIcon, url: '/dashboard/hostel-allocations' },
    { title: 'Hostel Fees', icon: CreditCard, url: '/dashboard/hostel-fees' },
    { title: 'Transport Routes', icon: Bus, url: '/dashboard/transport-routes' },
    { title: 'Transport Fees', icon: CreditCard, url: '/dashboard/transport-fees' },
  ],
};

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [notifications, setNotifications] = React.useState(mockNotifications);
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  let menuItems = roleMenus[user.role] || [];
  if (user.role === 'Student') {
    const enrollment = studentSpecificData[user.id];
    if (enrollment) {
      menuItems = menuItems.filter(item => {
        if (item.title === 'Hostel Stay' && enrollment.hostel === null) return false;
        if (item.title === 'Transport' && enrollment.transport === null) return false;
        return true;
      });
    }
  }

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar className="border-r border-sidebar-border bg-sidebar">
          <SidebarHeader className="p-4 border-b border-sidebar-border">
            <div className="flex items-center gap-3 px-2">
              <div className="p-2 bg-primary rounded-lg">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-white font-headline">UniNexus</span>
                <span className="text-[10px] text-sidebar-foreground/60 uppercase tracking-widest font-semibold">{user.role}</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-2">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.url}
                    tooltip={item.title}
                  >
                    <Link href={item.url} className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors">
                      <item.icon className="h-4 w-4" />
                      <span className="font-medium">{item.title}</span>
                      {pathname === item.url && <ChevronRight className="ml-auto h-4 w-4" />}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3 px-2 py-3 rounded-xl bg-sidebar-accent/30 mb-2">
              <Avatar className="h-9 w-9 border-2 border-primary/20">
                <AvatarImage src={`https://picsum.photos/seed/${user.id}/100/100`} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-semibold truncate text-white">{user.name}</span>
                <span className="text-[10px] text-sidebar-foreground/50 truncate">@{user.username}</span>
              </div>
            </div>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-sidebar-foreground/70 hover:text-white hover:bg-destructive/10"
              onClick={handleLogout}
            >
              <LogOut className="mr-3 h-4 w-4" />
              <span>Sign Out</span>
            </Button>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="flex flex-col flex-1">
          <header className="h-16 flex items-center justify-between px-6 border-b bg-white/80 backdrop-blur-md sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="md:hidden" />
              <div className="hidden md:flex flex-col">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">System Workspace</h2>
                <h1 className="text-xl font-bold font-headline capitalize">
                  {pathname === '/dashboard' ? 'Overview' : pathname.split('/').pop()?.replace('-', ' ')}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full relative">
                      <Bell className="h-5 w-5 text-muted-foreground" />
                      {unreadCount > 0 && (
                        <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-destructive rounded-full border-2 border-white" />
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-0 mr-4 shadow-2xl border-none">
                    <div className="bg-primary p-4 text-white flex justify-between items-center rounded-t-lg">
                      <h3 className="font-bold text-sm">Notifications</h3>
                      {unreadCount > 0 && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-[10px] h-auto p-0 text-white hover:bg-transparent hover:text-white/80"
                          onClick={handleMarkAllRead}
                        >
                          Mark all read
                        </Button>
                      )}
                    </div>
                    <ScrollArea className="h-[350px]">
                      {notifications.length > 0 ? (
                        <div className="divide-y">
                          {notifications.map((n) => (
                            <div key={n.id} className={cn("p-4 transition-colors", !n.isRead && "bg-primary/5")}>
                              <div className="flex gap-3">
                                {n.priority === 'High' ? (
                                  <AlertCircle className="h-4 w-4 text-destructive shrink-0" />
                                ) : n.isRead ? (
                                  <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                ) : (
                                  <Clock className="h-4 w-4 text-primary shrink-0" />
                                )}
                                <div className="space-y-1">
                                  <p className={cn("text-xs font-bold", !n.isRead ? "text-primary" : "text-foreground")}>{n.title}</p>
                                  <p className="text-[11px] text-muted-foreground leading-relaxed">{n.message}</p>
                                  <p className="text-[9px] text-muted-foreground/60">{new Date(n.timestamp).toLocaleDateString()} • {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-8 text-center space-y-2">
                          <Bell className="h-8 w-8 text-muted/30 mx-auto" />
                          <p className="text-xs text-muted-foreground">All caught up!</p>
                        </div>
                      )}
                    </ScrollArea>
                    <div className="p-2 border-t bg-muted/20 rounded-b-lg">
                      <Button variant="ghost" className="w-full text-[10px] font-bold h-8">View All Activity</Button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="h-8 w-px bg-border mx-2" />
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-3 py-1 font-medium hidden sm:flex">
                Session 2024-25
              </Badge>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-background">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
