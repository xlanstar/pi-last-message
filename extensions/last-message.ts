import { type ExtensionAPI, type ExtensionContext, parseSkillBlock } from "@earendil-works/pi-coding-agent";
import { truncateToWidth } from "@earendil-works/pi-tui";

const STATUS_KEY = "last-message";
const MAX_WIDTH = 80; // 終端機欄寬，中文字佔 2 欄

function textOf(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .filter((part) => part?.type === "text")
    .map((part) => part.text)
    .join(" ");
}

// /skill:name 送出後會展開成整份 SKILL.md，還原成使用者輸入的樣子
function collapseSkill(text: string): string {
  const skill = parseSkillBlock(text);
  return skill ? `/skill:${skill.name} ${skill.userMessage ?? ""}` : text;
}

function show(ctx: ExtensionContext, content: unknown) {
  const text = collapseSkill(textOf(content)).replace(/\s+/g, " ").trim();
  ctx.ui.setStatus(STATUS_KEY, text ? truncateToWidth(`› ${text}`, MAX_WIDTH, "…") : undefined);
}

function restore(ctx: ExtensionContext) {
  const branch = ctx.sessionManager.getBranch();
  for (let i = branch.length - 1; i >= 0; i--) {
    const entry = branch[i];
    if (entry?.type === "message" && entry.message.role === "user") {
      show(ctx, entry.message.content);
      return;
    }
  }
  show(ctx, "");
}

export default function (pi: ExtensionAPI) {
  pi.on("session_start", (_event, ctx) => restore(ctx));
  pi.on("session_tree", (_event, ctx) => restore(ctx));
  pi.on("message_start", (event, ctx) => {
    if (event.message.role === "user") show(ctx, event.message.content);
  });
}
