import { ProfileForm } from '@/components/employee/profile-form';
import { employees } from '@/lib/data';

export default function ProfilePage() {
  const employee = employees[0]; // Mock logged-in user

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and skills.</p>
      </div>
      <div className="max-w-2xl">
        <ProfileForm employee={employee} />
      </div>
    </div>
  );
}
