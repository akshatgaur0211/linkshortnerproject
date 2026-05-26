import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-1 items-center justify-center bg-background p-6">
      <section className="w-full max-w-2xl rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">LinkShortnerProject</p>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Clerk Authentication Ready
            </h1>
          </div>
        </div>

        <p className="mb-6 text-muted-foreground">
          Create your first account with Clerk using the actions below.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <SignInButton mode="modal">
            <Button className="w-full sm:w-auto">Sign in</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button variant="outline" className="w-full sm:w-auto">
              Sign up
            </Button>
          </SignUpButton>
        </div>
      </section>
    </main>
  );
}
