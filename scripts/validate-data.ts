// データ検証スクリプトの雛形（Step 4）。参照整合性などの本格的な検証と CI 組み込みは Step 13。
// 使い方: npm run validate-data            （開発中：sample を許可）
//         npm run validate-data -- --no-sample （公開ビルド：sample が残っていたら失敗）
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { collectionSchemas } from '../src/schemas';

const noSample = process.argv.includes('--no-sample');
const dataDir = resolve(process.cwd(), 'public/data');

let failed = false;
let sampleCount = 0;
const counts: Record<string, number> = {};

for (const [name, schema] of Object.entries(collectionSchemas)) {
  const json = JSON.parse(readFileSync(resolve(dataDir, `${name}.json`), 'utf-8'));
  const result = schema.safeParse(json);
  if (!result.success) {
    failed = true;
    console.error(`✗ ${name}.json`);
    for (const issue of result.error.issues) {
      console.error(`  ${issue.path.join('.')}: ${issue.message}`);
    }
    continue;
  }
  const items = result.data as { id: string; dataStatus: string }[];
  const ids = new Set(items.map((i) => i.id));
  if (ids.size !== items.length) {
    failed = true;
    console.error(`✗ ${name}.json: id が重複しています`);
  }
  counts[name] = items.length;
  sampleCount += items.filter((i) => i.dataStatus === 'sample').length;
  console.log(`✓ ${name}.json (${items.length}件)`);
}

if (noSample && sampleCount > 0) {
  failed = true;
  console.error(`✗ sample データが ${sampleCount} 件残っています（--no-sample）`);
}

if (failed) process.exit(1);

writeFileSync(
  resolve(dataDir, 'meta.json'),
  JSON.stringify(
    { schemaVersion: 1, generatedAt: new Date().toISOString(), counts, sampleCount },
    null,
    2,
  ) + '\n',
);
console.log('meta.json を生成しました');
