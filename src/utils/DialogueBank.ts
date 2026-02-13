// ─── Dialogue Bank Utility ───────────────────────────────────────

export function getRandomDialogue(dialogues: string[]): string {
    return dialogues[Math.floor(Math.random() * dialogues.length)];
}
