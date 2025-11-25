"use client";

import React from "react";
import { Coins } from "lucide-react";
import { auth } from "~/lib/auth";

export function Credits() {
  const session = auth.useSession();

  const credits = session?.user?.credits ?? 0;

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-zinc-900 rounded-xl">
      <Coins className="h-4 w-4 text-yellow-400" />
      <p className="text-sm font-medium">{credits} credits</p>
    </div>
  );
}
