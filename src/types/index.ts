import type { z } from 'zod';
import type {
  DataMetaSchema,
  FanEventSchema,
  MemberSchema,
  QuizSchema,
  RefSchema,
  SeriesSchema,
  SourceRefSchema,
  VideoSchema,
  WikiEntrySchema,
  collectionSchemas,
} from '../schemas';

export type SourceRef = z.infer<typeof SourceRefSchema>;
export type Ref = z.infer<typeof RefSchema>;
export type Video = z.infer<typeof VideoSchema>;
export type Member = z.infer<typeof MemberSchema>;
export type Series = z.infer<typeof SeriesSchema>;
export type WikiEntry = z.infer<typeof WikiEntrySchema>;
export type FanEvent = z.infer<typeof FanEventSchema>;
export type Quiz = z.infer<typeof QuizSchema>;
export type DataMeta = z.infer<typeof DataMetaSchema>;

export type CollectionName = keyof typeof collectionSchemas;

export interface CollectionMap {
  videos: Video[];
  members: Member[];
  series: Series[];
  wiki: WikiEntry[];
  events: FanEvent[];
  quizzes: Quiz[];
}

// 設計書 §5：画面側が loading / error / ready を振り分けるための共通状態（Step 5 で useCollection が使う）
export type LoadState<T> =
  | { status: 'loading' }
  | { status: 'error'; error: Error; retry: () => void }
  | { status: 'ready'; data: T };
