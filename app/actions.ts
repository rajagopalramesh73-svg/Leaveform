"use server";

import { tasks } from "@trigger.dev/sdk/v3";
import { leaveSchema } from "@/lib/schema";

export async function submitLeaveAction(
  raw: unknown,
): Promise<{ ok: true; runId: string } | { ok: false; error: string }> {
  const parsed = leaveSchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { ok: false, error: first?.message ?? "Validation failed" };
  }

  try {
    const handle = await tasks.trigger("leave", parsed.data as Record<string, unknown>);
    return { ok: true, runId: handle.id };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to submit leave request",
    };
  }
}
