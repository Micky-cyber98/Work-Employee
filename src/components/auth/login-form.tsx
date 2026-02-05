'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Building, User } from 'lucide-react';
import Link from 'next/link';

export function LoginForm() {
  return (
    <Tabs defaultValue="employee" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="employee">
          <User className="mr-2 h-4 w-4" />
          Employee
        </TabsTrigger>
        <TabsTrigger value="admin">
          <Building className="mr-2 h-4 w-4" />
          Admin
        </TabsTrigger>
      </TabsList>
      <TabsContent value="employee">
        <Card>
          <CardHeader>
            <CardTitle>Employee Login</CardTitle>
            <CardDescription>Enter your credentials to access your dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="employee-email">Email</Label>
              <Input id="employee-email" type="email" placeholder="m@example.com" defaultValue="olivia.martin@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="employee-password">Password</Label>
              <Input id="employee-password" type="password" defaultValue="password" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Link href="/employee/dashboard" className="w-full">
              <Button className="w-full">Login</Button>
            </Link>
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <a href="#" className="text-primary hover:underline">
                Sign Up
              </a>
            </p>
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="admin">
        <Card>
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
            <CardDescription>Enter admin credentials to access the console.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email</Label>
              <Input id="admin-email" type="email" placeholder="admin@example.com" defaultValue="admin@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-password">Password</Label>
              <Input id="admin-password" type="password" defaultValue="password" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Link href="/admin/dashboard" className="w-full">
              <Button className="w-full">Login</Button>
            </Link>
             <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <a href="#" className="text-primary hover:underline">
                Sign Up
              </a>
            </p>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
