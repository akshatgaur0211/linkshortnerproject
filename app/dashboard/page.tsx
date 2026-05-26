import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";

export default async function DashboardPage() {
  const { userId, redirectToSignIn } = await auth();

  if (!userId) {
    return redirectToSignIn();
  }

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-end">
        <UserButton />
      </div>

      <section className="mx-auto mt-8 w-full max-w-6xl rounded-xl border border-border bg-card p-6">
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
      </section>
    </main>
  );
}
