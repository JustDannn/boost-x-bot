// boost-x-bot: hands in @daninrfth's replies to make.fun's newest posts on X.
// The program validates POSTS.json and writes a normalised copy to the output folder.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8')) as { posts?: unknown };
const posts = Array.isArray(raw.posts) ? raw.posts.filter((p): p is string => typeof p === 'string') : [];

const statusLink = /^https:\/\/(www\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const bad = posts.filter((p) => !statusLink.test(p));
if (posts.length < 1 || posts.length > 4 || bad.length > 0) {
  console.error(`POSTS.json needs 1 to 4 X status links; got ${posts.length}, invalid: ${bad.join(', ') || 'none'}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POSTS.json'), JSON.stringify({ posts }) + '\n');
