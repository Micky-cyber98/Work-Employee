import { LoginForm } from '@/components/auth/login-form';
import { Icons } from '@/components/icons';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Icons.logo className="h-12 w-12 text-primary" />
        </div>
        <h1 className="mb-2 text-center text-3xl font-bold tracking-tight text-foreground">
          Welcome to EmpowerHub
        </h1>
        <p className="mb-8 text-center text-muted-foreground">
          Your AI-Powered Employee Empowerment Platform
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
