import { twMerge } from "tailwind-merge";
import { localeKey } from "@/config";
import { getTranslator } from "@/utils/localization";
import Badge from "../common/Badge";

const tools = [
  {
    title: "Git",
    icon: "GitBranchPlus" as const,
  },
  {
    title: "Linux",
    icon: "Computer" as const,
  },
  {
    title: "Docker",
    icon: "Box" as const,
  },
  {
    title: "Azure",
    icon: "ServerCog" as const,
  },
  {
    title: "AWS",
    icon: "ServerCog" as const,
  },
  {
    title: "Vercel",
    icon: "ServerCog" as const,
  },

  {
    title: "Figma",
    icon: "Figma" as const,
  },
  {
    title: "Notion",
    icon: "FolderKanban" as const,
  },
  {
    title: "Codex",
    icon: "BrainCircuit" as const,
  },
  {
    title: "Gemini",
    icon: "Sparkles" as const,
  },
  {
    title: "Antigravity",
    icon: "Rocket" as const,
  },
  {
    title: "Cursor",
    icon: "MousePointer2" as const,
  },
  {
    title: "NotebookLM",
    icon: "Notebook" as const,
  },
  {
    title: "Copilot",
    icon: "Bot" as const,
  },
  {
    title: "Dify",
    icon: "Zap" as const,
  },
  {
    title: "n8n",
    icon: "Workflow" as const,
  },

  {
    title: "Claude Code",
    icon: "BrainCircuit" as const,
  },
  {
    title: "Devin",
    icon: "BrainCircuit" as const,
  },
];

export default async function ToolBadges({
  locale,
  className,
}: {
  locale: localeKey;
  className?: string;
}) {
  const t = await getTranslator(locale, ["home", "tools"]);

  return (
    <div className={twMerge("flex justify-center gap-1 flex-wrap py-2", className)}>
      {tools.map((tool, idx) => (
        <Badge key={idx} title={t(tool.title)} icon={tool.icon} />
      ))}
    </div>
  );
}
