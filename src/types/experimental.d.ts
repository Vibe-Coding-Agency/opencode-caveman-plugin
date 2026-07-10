import type { UserMessage, Part } from '@opencode-ai/sdk'

declare module '@opencode-ai/plugin' {
  export interface Hooks {
    'experimental.chat.system.transform'?: (
      input: {
        sessionID: string
        message?: UserMessage
        parts: Part[]
      },
      output: { system: string[] },
    ) => Promise<void>
  }
}
