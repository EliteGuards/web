import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/site/logo";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: PageProps<"/secured/admin/login">) {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="surface-dark mb-6 flex justify-center rounded-lg bg-navy-950 py-5">
          <Logo />
        </div>
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h1 className="text-xl font-semibold">Admin sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">For Elite Guards staff only.</p>
          <Suspense>
            <LoginFormWithParams searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

async function LoginFormWithParams({ searchParams }: Pick<PageProps<"/secured/admin/login">, "searchParams">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "";
  const notice =
    sp.error === "forbidden" ? "Please sign in with an admin account to continue." : undefined;
  return <LoginForm next={next} notice={notice} />;
}
