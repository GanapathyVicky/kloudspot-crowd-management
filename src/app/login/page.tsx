import Link from "next/link";
import { Activity, ArrowRight, LockKeyhole } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-10">
      <div className="flex w-full max-w-md flex-col gap-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Activity className="size-6" />
          </span>
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">Kloudspot</h1>
            <p className="text-sm text-muted-foreground">
              Crowd Management System
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LockKeyhole className="size-4" />
              Sign in
            </CardTitle>
            <CardDescription>
              Visual placeholder for the authentication screen
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4" aria-label="Sign in form">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="operator@example.com"
                  autoComplete="email"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
              </div>
              <Button type="button" disabled className="w-full">
                Sign in
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col gap-2 text-center">
            <Link
              href="/dashboard"
              className={buttonVariants({ variant: "link", size: "sm" })}
            >
              Open dashboard preview
              <ArrowRight />
            </Link>
            <p className="text-xs text-muted-foreground">
              Authentication is not connected in this prototype.
            </p>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
