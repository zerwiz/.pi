import type {
  ExtensionAPI,
  ExtensionContext,
} from "@mariozechner/pi-coding-agent";

/**
 * Session Replay Extension
 *
 * Commands:
 * /replay              — Show a summary of the current session history
 * /session-info      — Show session info (file path, CWD, message count)
 */

export default function (pi: ExtensionAPI) {
  // Get branch helper
  const getBranch = (ctx: ExtensionContext) => ctx.sessionManager.getBranch();

  // Replay command - show session history summary
  pi.registerCommand("replay", {
    description: "Show a summary of the current session history",
    handler: async (_args: string, ctx: ExtensionContext) => {
      const branchData = getBranch(ctx);

      if (!branchData || !Array.isArray(branchData)) {
        ctx.ui.notify("No session history found.", "warning");
        return;
      }

      const limit = 20;
      const recent = branchData.slice(-limit);

      const preview = recent
        .map((entry: { type?: string; message?: unknown }) => {
          if (entry.type !== "message" || !entry.message) {
            return "";
          }

          const msg = entry.message as {
            role?: string;
            content?: string | { type: string; text?: string; name?: string }[];
          };
          if (!msg || !("content" in msg)) {
            return "";
          }

          if (typeof msg.content === "string") {
            return `[${msg.role}] ${msg.content.slice(0, 150)}${msg.content.length > 150 ? "..." : ""}`;
          }

          if (Array.isArray(msg.content)) {
            return `[${msg.role}] ${msg.content
              .map((c: { type: string; text?: string; name?: string }) => {
                if (c.type === "text") return c.text;
                if (c.type === "toolCall") return `Tool: ${c.name}`;
                return "";
              })
              .filter(Boolean)
              .join(" | ")}${msg.content.length > 3 ? "..." : ""}`;
          }

          return "";
        })
        .join("\n\n");

      if (preview.length === 0) {
        ctx.ui.notify("No messages to replay.", "info");
        return;
      }

      ctx.ui.notify(
        `Session Replay (${recent.length} messages):\n\n${preview}`,
        "info",
      );
    },
  });

  // Session status command - show session metadata
  pi.registerCommand("session-info", {
    description: "Show session info (path, tokens, cost)",
    handler: async (_args: string, ctx: ExtensionContext) => {
      const file =
        (
          ctx.sessionManager as { getSessionFile?: () => string | undefined }
        )?.getSessionFile?.() || "(no file)";
      const cwd = process.cwd();

      const branch = getBranch(ctx);
      const messages = branch ? branch.length : 0;

      const stats = `Session info:\n  File: ${file}\n  CWD: ${cwd}\n  Messages: ${messages}`;

      ctx.ui.notify(stats, "info");
    },
  });
}
