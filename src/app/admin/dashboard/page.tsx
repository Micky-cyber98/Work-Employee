import { EmployeeTable } from '@/components/admin/employee-table';
import { KeyMetrics } from '@/components/admin/key-metrics';
import { admins } from '@/lib/data';

export default function AdminDashboardPage() {
  const admin = admins[0]; // Mock logged-in admin

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {admin.name}.</p>
      </div>
      <KeyMetrics />
      <EmployeeTable />
    </div>
  );
}
