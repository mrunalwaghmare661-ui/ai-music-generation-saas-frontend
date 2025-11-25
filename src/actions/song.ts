"use server";

import { db } from "~/server/db";
import { auth } from "~/lib/auth";

export async function toggleLikeSong(songId: string) {
  const session = await auth.api.getSession();

  if (!session?.user) {
    return { error: "Not authenticated" };
  }

  const userId = session.user.id;

  const existingLike = await db.like.findUnique({
    where: {
      userId_songId: {
        userId,
        songId,
      },
    },
  });

  if (existingLike) {
    await db.like.delete({
      where: {
        userId_songId: {
          userId,
          songId,
        },
      },
    });

    return { liked: false };
  }

  await db.like.create({
    data: {
      userId,
      songId,
    },
  });

  return { liked: true };
}
