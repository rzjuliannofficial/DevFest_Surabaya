import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import AdminSidebar from '@/components/layout/admin-sidebar';
import { FirebaseClientProvider } from '@/firebase/client-provider';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FirebaseClientProvider>
      <SidebarProvider>
        <Sidebar collapsible="icon" side="left" variant='sidebar' defaultOpen={true}>
            <AdminSidebar />
        </Sidebar>
        <SidebarInset>
            <div className="p-4 sm:p-6 lg:p-8 bg-background min-h-screen">
                {children}
            </div>
        </SidebarInset>
      </SidebarProvider>
    </FirebaseClientProvider>
  );
}
