/* =========================================================
   Test reporter for GitHub Actions (used by npm test).
   On GitHub, every failed test becomes an error annotation:
   the run page then lists which test failed and why, without
   opening the full log. On your own computer it prints nothing
   (the normal "spec" report is printed as usual).
   ========================================================= */
import path from 'node:path';

const onGitHub = process.env.GITHUB_ACTIONS === 'true';
// GitHub workflow-command escaping
const data = s => String(s).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
const prop = s => data(s).replace(/:/g, '%3A').replace(/,/g, '%2C');

export default async function* githubReporter(source) {
  const names = [];                                   // names[nesting] = the test running at that depth
  for await (const event of source) {
    if (!onGitHub) continue;
    if (event.type === 'test:start') names[event.data.nesting] = event.data.name;
    if (event.type !== 'test:fail') continue;
    const { name, nesting, file, line, details } = event.data;
    const error = details?.error || {};
    // a parent that failed only because a subtest failed, or a test cancelled with it, adds nothing
    if (error.failureType === 'subtestsFailed' || error.failureType === 'cancelledByParent') continue;
    const title = [...names.slice(0, nesting), name].join(' › ');
    const message = String(error.cause?.message || error.message || 'failed').slice(0, 800);
    const where = file ? `file=${prop(path.relative(process.cwd(), file).split(path.sep).join('/'))}${line ? `,line=${line}` : ''},` : '';
    yield `::error ${where}title=${prop(title)}::${data(message)}\n`;
  }
}
