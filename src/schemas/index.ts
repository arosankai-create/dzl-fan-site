import { z } from 'zod';

// 設計書 §3・§4 に対応。型は z.infer で生成し、ここを唯一の定義元にする。
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const dateTime = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+09:00$/);
const slug = z.string().regex(/^[a-z0-9-]+$/);

export const DataStatusSchema = z.enum(['verified', 'sample']);

export const SourceRefSchema = z.object({
  title: z.string().min(1),
  url: z.string().url().startsWith('https://'),
  checkedAt: date,
});

const baseShape = {
  dataStatus: DataStatusSchema,
  sources: z.array(SourceRefSchema),
  updatedAt: date,
};

// verified は sources 1件以上必須
function requireSources<T extends z.ZodTypeAny>(schema: T) {
  return schema.superRefine((v, ctx) => {
    const r = v as { dataStatus: string; sources: unknown[] };
    if (r.dataStatus === 'verified' && r.sources.length < 1) {
      ctx.addIssue({ code: 'custom', message: 'verified には sources が1件以上必要です' });
    }
  });
}

export const RefSchema = z.object({
  type: z.enum(['wiki', 'video', 'member', 'series', 'event']),
  id: z.string().min(1),
});

export const VideoSchema = requireSources(
  z.object({
    ...baseShape,
    id: z.string().min(1),
    youtubeId: z.string().min(1), // 実データは11文字。sample は例外のため validate-data 側で確認
    title: z.string().min(1),
    publishedAt: date,
    kind: z.enum(['video', 'live', 'short', 'other']),
    memberIds: z.array(slug),
    seriesId: slug.optional(),
    tags: z.array(z.string()),
    durationSec: z.number().int().positive().optional(),
    summary: z.string().max(200).optional(),
  }),
);

export const MemberSchema = requireSources(
  z.object({
    ...baseShape,
    id: slug,
    name: z.string().min(1),
    nameKana: z.string().optional(),
    role: z.string().optional(),
    profile: z.string().max(200).optional(),
    links: z.array(z.object({ label: z.string(), url: z.string().url().startsWith('https://') })).optional(),
  }),
);

export const SeriesSchema = requireSources(
  z.object({
    ...baseShape,
    id: slug,
    title: z.string().min(1),
    description: z.string().optional(),
    memberIds: z.array(slug),
    status: z.enum(['ongoing', 'ended', 'unknown']),
    startedOn: date.optional(),
  }),
);

export const WikiEntrySchema = requireSources(
  z.object({
    ...baseShape,
    id: slug,
    term: z.string().min(1),
    reading: z.string().min(1),
    aliases: z.array(z.string()),
    category: z.enum(['person', 'series', 'term', 'event', 'other']),
    summary: z.string().max(80),
    body: z.array(z.string()),
    related: z.array(RefSchema),
  }),
);

export const FanEventSchema = requireSources(
  z.object({
    ...baseShape,
    id: slug,
    title: z.string().min(1),
    startAt: z.union([date, dateTime]),
    endAt: z.union([date, dateTime]).optional(),
    allDay: z.boolean(),
    kind: z.enum(['live', 'stream', 'goods', 'collab', 'anniversary', 'other']),
    status: z.enum(['scheduled', 'held', 'cancelled', 'unknown']),
    memberIds: z.array(slug),
    location: z.string().optional(),
    url: z.string().url().startsWith('https://').optional(),
    description: z.string().optional(),
  }),
);

export const QuizSchema = requireSources(
  z
    .object({
      ...baseShape,
      id: slug,
      question: z.string().min(1),
      choices: z.array(z.string().min(1)).min(2).max(4),
      answerIndex: z.number().int().min(0),
      explanation: z.string().min(1),
      difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
      tags: z.array(z.string()),
      related: RefSchema.optional(),
    })
    .refine((q) => q.answerIndex < q.choices.length, { message: 'answerIndex が範囲外です' }),
);

export const DataMetaSchema = z.object({
  schemaVersion: z.number().int(),
  generatedAt: z.string(),
  counts: z.object({
    videos: z.number().int(),
    members: z.number().int(),
    series: z.number().int(),
    wiki: z.number().int(),
    events: z.number().int(),
    quizzes: z.number().int(),
  }),
  sampleCount: z.number().int(),
});

export const collectionSchemas = {
  videos: z.array(VideoSchema),
  members: z.array(MemberSchema),
  series: z.array(SeriesSchema),
  wiki: z.array(WikiEntrySchema),
  events: z.array(FanEventSchema),
  quizzes: z.array(QuizSchema),
} as const;
