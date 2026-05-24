import * as vscode from "vscode";
import markdownItContainer from "markdown-it-container";
import { full as emojiPlugin } from "markdown-it-emoji";

export function activate(context: vscode.ExtensionContext) {
  return {
    extendMarkdownIt(md: any) {
      md.use(markdownItContainer, "alert", {
        validate: () => true,
        render: (tokens: any, idx: number) => {
          if (tokens[idx].nesting === 1) {
            return '<div class="alert">';
          } else {
            return "</div>";
          }
        },
      });

      md.use(markdownItContainer, "spoiler", {
        marker: "?",
        validate: () => true,
        render: (tokens: any, idx: number) => {
          if (tokens[idx].nesting === 1) {
            let title = tokens[idx].info.trim();

            if (
              (title.startsWith('"') && title.endsWith('"')) ||
              (title.startsWith("'") && title.endsWith("'"))
            ) {
              title = title.slice(1, -1);
            }

            if (!title) {
              title = "Spoiler";
            }

            return `<div class="spoiler"><details><summary>${title}</summary>`;
          } else {
            return "</details></div>";
          }
        },
      });

      md.use(emojiPlugin);

      return md;
    },
  };
}

export function deactivate() {}
