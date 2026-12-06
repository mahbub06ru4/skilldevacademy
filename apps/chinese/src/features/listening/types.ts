import type { Question, Verification } from '@skilldev/core';
export interface DLine { id: string; speaker: string; text: string; reading: string; en: string; bn: string; audioId: string | null }
export interface Dialogue {
  id: string; slug: string; title: { en: string; bn: string }; situation: { en: string; bn: string };
  lines: DLine[]; questions: Question[]; sourceId: string; verification: Verification;
}
