"use client";

import { BetterAuthProvider } from "better-auth/ui";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export function Providers({ children }) {
  const router = useRouter();

  return (
    <BetterAuthProvider
      client={authClient}
      navigate={router.push}
      replace={router.replace}
      Link={Link}
    >
      {children}
    </BetterAuthProvider>
  );
}
