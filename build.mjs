// Writes the commit this build came from, so the page can show it.
import { writeFileSync } from 'node:fs';
const sha = (process.env.VERCEL_GIT_COMMIT_SHA || process.env.BUILD_SHA || 'local').slice(0, 7);
writeFileSync(new URL('./public/build.txt', import.meta.url), sha + '\n');
console.log('build', sha);
