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
  LifeBuoy,
  ClipboardList,
  MessageSquare,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Navigation,
  TrendingUp,
  BellRing,
  UserPlus,
  Workflow,
  Inbox,
  Check,
  Trash2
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { User, Role, Notification } from '@/lib/types';
import { mockNotifications } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const roleMenus: Record<Role, any[]> = {
  'Student': [
    { title: 'Dashboard', icon: LayoutDashboard, url: '/dashboard' },
    { title: 'Campus Services', icon: FileText, url: '/dashboard/services' },
    { title: 'Support & Issues', icon: LifeBuoy, url: '/dashboard/grievances' },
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
    { title: 'Overview', icon: LayoutDashboard, url: '/dashboard' },
    { title: 'Route Planner', icon: MapPin, url: '/dashboard/transport-routes' },
    { title: 'Seat Allocations', icon: UserPlus, url: '/dashboard/transport-allocations' },
    { title: 'Service Queue', icon: Inbox, url: '/dashboard/transport-requests' },
    { title: 'Staff Ops', icon: Navigation, url: '/dashboard/transport-drivers' },
    { title: 'Fleet Analytics', icon: TrendingUp, url: '/dashboard/transport-analytics' },
    { title: 'Transit Alerts', icon: BellRing, url: '/dashboard/transport-notifications' },
    { title: 'Absence Registry', icon: CalendarDays, url: '/dashboard/transport-absences' },
    { title: 'Billing', icon: CreditCard, url: '/dashboard/transport-fees' },
  ],
  'Super Admin': [
    { title: 'God View', icon: LayoutDashboard, url: '/dashboard' },
    { title: 'User Governance', icon: ShieldAlert, url: '/dashboard/users' },
    { title: 'Global Reports', icon: BarChart3, url: '/dashboard/reports' },
    { title: 'System Engine', icon: Settings, url: '/dashboard/settings' },
    { title: 'Admissions', icon: FileCheck, url: '/dashboard/applications' },
    { title: 'Student Registry', icon: Users, url: '/dashboard/students' },
    { title: 'Fee Oversight', icon: CreditCard, url: '/dashboard/office-fees' },
    { title: 'Service Desk', icon: FileText, url: '/dashboard/office-requests' },
    { title: 'Tasks & SLAs', icon: ClipboardList, url: '/dashboard/office-tasks' },
    { title: 'Room Allocations', icon: HomeIcon, url: '/dashboard/hostel-allocations' },
    { title: 'Leave Registry', icon: CalendarDays, url: '/dashboard/hostel-leaves' },
    { title: 'Fleet Planner', icon: MapPin, url: '/dashboard/transport-routes' },
    { title: 'Seat Mapping', icon: UserPlus, url: '/dashboard/transport-allocations' },
    { title: 'Service Queue', icon: Inbox, url: '/dashboard/transport-requests' },
    { title: 'Staff Analytics', icon: TrendingUp, url: '/dashboard/transport-analytics' },
  ],
};

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [notifications, setNotifications] = React.useState<Notification[]>([]);
  const router = useRouter();
  const pathname = usePathname();

  const fetchNotifications = async (currentUser: User) => {
    try {
      const res = await fetch('/api/data/circulars');
      const circulars = await res.json();
      
      let circularNotifs: Notification[] = [];
      if (Array.isArray(circulars)) {
        circularNotifs = circulars
          .filter(c => {
            if (c.targetAudience === 'all') return true;
            if (c.targetAudience === 'dept' && c.targetDetail === currentUser.course) return true;
            if (c.targetAudience === 'defaulters' && currentUser.role === 'Student') return true; // Show to all for now or check fee status
            return false;
          })
          .map(c => ({
            id: c.id,
            title: `OFFICIAL: ${c.subject}`,
            message: c.content,
            priority: c.targetAudience === 'defaulters' ? 'High' : 'Medium',
            timestamp: c.timestamp,
            isRead: false
          }));
      }

      const combined = [...circularNotifs, ...mockNotifications].sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
      
      setNotifications(combined);
    } catch (e) {
      setNotifications(mockNotifications);
    }
  };

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
    } else {
      const u = JSON.parse(storedUser);
      setUser(u);
      fetchNotifications(u);
    }
  }, [router]);

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const menuItems = (roleMenus[user.role] || []).filter(item => {
    if (user.role === 'Student' && user.services) {
      if (item.title === 'Hostel Stay') return user.services.hostel === true;
      if (item.title === 'Transport') return user.services.transport === true;
    }
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div data-theme={user.role} className="min-h-screen w-full">
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <Sidebar className="border-r border-sidebar-border bg-sidebar">
            <SidebarHeader className="p-4 border-b border-sidebar-border">
              <div className="flex items-center gap-3 px-2">
                <div className="p-2 bg-primary rounded-lg shadow-lg shadow-primary/20">
                  <GraduationCap className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg tracking-tight text-white font-headline uppercase">UniNexus</span>
                  <span className="text-[10px] text-sidebar-foreground/60 uppercase tracking-widest font-black">{user.role}</span>
                </div>
              </div>
            </SidebarHeader>
            <SidebarContent className="p-2">
              <ScrollArea className="h-full">
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={pathname === item.url}
                        tooltip={item.title}
                      >
                        <Link href={item.url} className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sidebar-foreground hover:text-white hover:bg-white/5">
                          <item.icon className="h-4 w-4" />
                          <span className="font-medium text-xs uppercase tracking-tight">{item.title}</span>
                          {pathname === item.url && <ChevronRight className="ml-auto h-4 w-4 text-white" />}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </ScrollArea>
            </SidebarContent>
            <SidebarFooter className="p-4 border-t border-sidebar-border">
              <div className="flex items-center gap-3 px-2 py-3 rounded-xl bg-sidebar-accent/30 mb-2 text-left border border-white/5">
                <Avatar className="h-9 w-9 border-2 border-primary/20 shrink-0">
                  <AvatarImage src={`https://picsum.photos/seed/${user.id}/100/100`} />
                  <AvatarFallback>{user.name ? user.name.charAt(0) : 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-sm font-semibold truncate text-white">{user.name}</span>
                  <span className="text-[10px] text-sidebar-foreground/50 truncate">@{user.username}</span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                className="w-full justify-start text-sidebar-foreground/70 hover:text-white hover:bg-destructive/10 h-10"
                onClick={handleLogout}
              >
                <LogOut className="mr-3 h-4 w-4" />
                <span className="font-black text-[10px] uppercase tracking-widest">Sign Out</span>
              </Button>
            </SidebarFooter>
            <SidebarRail />
          </Sidebar>

          <SidebarInset className="flex flex-col flex-1">
            <header className="h-16 flex items-center justify-between px-6 border-b bg-white/80 backdrop-blur-md sticky top-0 z-30">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="md:hidden" />
                <div className="hidden md:flex flex-col text-left">
                  <h2 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Digital Campus Hub</h2>
                  <h1 className="text-lg font-black font-headline uppercase tracking-tighter text-primary leading-none">
                    {pathname === '/dashboard' ? 'Institutional Overview' : pathname.split('/').pop()?.replace('-', ' ')}
                  </h1>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full relative h-10 w-10 hover:bg-primary/5 transition-all">
                      <Bell className="h-5 w-5 text-slate-600" />
                      {unreadCount > 0 && (
                        <span className="absolute top-2.5 right-2.5 h-2.5 w-2.5 bg-primary rounded-full border-2 border-white shadow-[0_0_10px_hsl(var(--primary))]" />
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[90vw] md:w-96 p-0 mr-4 shadow-2xl border-none rounded-2xl md:rounded-[2rem] overflow-hidden bg-white">
                    <div className="bg-primary p-6 text-white flex justify-between items-center relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10"><Bell className="h-20 w-20 -mr-5 -mt-5" /></div>
                      <div className="relative z-10">
                        <h3 className="font-black text-[11px] uppercase tracking-[0.3em]">Institutional Alerts</h3>
                        <p className="text-[9px] font-bold text-white/60 uppercase">{unreadCount} Pending Reconcilliation</p>
                      </div>
                      {unreadCount > 0 && (
                        <Button variant="ghost" size="sm" className="relative z-10 text-[9px] font-black uppercase text-white hover:bg-white/10 px-4 h-8 rounded-xl" onClick={markAllRead}>
                          Mark All Read
                        </Button>
                      )}
                    </div>
                    <ScrollArea className="h-[400px]">
                      {notifications.length > 0 ? (
                        <div className="divide-y divide-slate-100">
                          {notifications.map((n) => (
                            <div 
                              key={n.id} 
                              className={cn(
                                "p-6 hover:bg-slate-50 transition-all relative group cursor-pointer",
                                !n.isRead && "bg-primary/[0.02]"
                              )}
                              onClick={() => markAsRead(n.id)}
                            >
                              {!n.isRead && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
                              )}
                              <div className="flex justify-between items-start gap-4">
                                <h4 className={cn(
                                  "text-[11px] font-black uppercase tracking-tight transition-colors",
                                  n.isRead ? "text-slate-500" : "text-slate-900 group-hover:text-primary"
                                )}>
                                  {n.title}
                                </h4>
                                <span className="text-[8px] font-black text-muted-foreground uppercase shrink-0 whitespace-nowrap bg-slate-100 px-2 py-1 rounded-md">
                                  {new Date(n.timestamp).toLocaleDateString()}
                                </span>
                              </div>
                              <p className={cn(
                                "text-[10px] mt-2 leading-relaxed italic",
                                n.isRead ? "text-slate-400" : "text-slate-600"
                              )}>
                                "{n.message}"
                              </p>
                              <div className="mt-4 flex items-center justify-between">
                                 <Badge className={cn(
                                   "text-[7px] font-black uppercase px-3 py-1 border-none tracking-widest",
                                   n.priority === 'High' ? "bg-red-100 text-red-700" : 
                                   n.priority === 'Medium' ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-700"
                                 )}>
                                   {n.priority} Node
                                 </Badge>
                                 {!n.isRead && (
                                   <span className="text-[8px] font-black text-primary uppercase flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                     <Check className="h-2 w-2" /> Mark Reconciled
                                   </span>
                                 )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-20 text-center space-y-4">
                          <BellRing className="h-12 w-12 text-slate-100 mx-auto" />
                          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] italic">
                            No institutional alerts detected in current node.
                          </p>
                        </div>
                      )}
                    </ScrollArea>
                    <div className="bg-slate-50 p-4 border-t text-center">
                      <button className="text-[9px] font-black uppercase text-muted-foreground hover:text-primary transition-colors tracking-widest">
                        Access Notification Archive
                      </button>
                    </div>
                  </PopoverContent>
                </Popover>
                <div className="h-8 w-px bg-border mx-2" />
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-2 font-black text-[10px] uppercase tracking-widest hidden sm:flex rounded-xl shadow-inner">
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
    </div>
  );
}