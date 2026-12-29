# Next Prompt & Tab Completion · PromptWake

Next Prompt & Tab Completion: after a DeepSeek Harness reply, see one follow-up as ghost text. Match unfinished requests locally or opt into model-based prompt prediction. Tab fills an editable draft. Nothing sends automatically.

![Next Prompt & Tab Completion · PromptWake](https://raw.githubusercontent.com/gifts1912/next-prompt-prediction-tab-completion-promptwake/main/assets/demo-promptwake-en.gif)

Independent follow-up suggestions for DeepSeek Harness 0.4.0-rc.1 on desktop and local web. Not affiliated with DeepSeek.

Select **Next prompt** above the composer and opt in for the open chat. After an eligible reply, press Tab or click **Fill draft** to insert the suggestion. Review and edit it before sending. Escape, Dismiss or typing discards the suggestion. Click the switch again to turn it off.

- **Local** matches an explicit unfinished action against your latest request, showing the source. For example, “Fix login and run tests” followed by “Remaining: run tests.” suggests “run tests”. Limited English and Chinese phrasing. No additional model request.
- **Model (recommended)** weighs the original goal, later corrections and unresolved steps. It checks the quoted source against visible excerpts before displaying a suggestion. It skips explicit choices and permission requests when detected. Model can make one extra billable prediction per eligible turn using the conversation's model provider. The request includes up to seven clipped user and assistant texts (first and recent, each up to 900 UTF-16 units). Tool, reasoning and system blocks and attachment binaries are excluded. Plain text may contain sensitive data. Avoid sensitive chats.

Disabled by default. No separate analytics, credential access, tool execution, transcript storage or automatic submission by this plugin. Host and model provider policies still apply. Skips busy drafts, attachments, queued messages, plan mode, failed turns and subagents. Other placeholder plugins may conflict.

Try the demo without touching your draft. Opening More tools requests a list from ZhiyuanV as needed, using the plugin name, version, language, host, OS and display settings. Chat and draft text stay out of this request. The list and preferences are cached locally. Links include a referral tag.
