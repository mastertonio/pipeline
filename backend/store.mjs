import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export function createStore(directory) {
  let pending = Promise.resolve();
  const fileFor = id => {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) throw new Error('Invalid project ID');
    return path.join(directory, `${id}.json`);
  };
  const load = async id => {
    try { return JSON.parse(await readFile(fileFor(id), 'utf8')); }
    catch (error) { if (error.code === 'ENOENT') return null; throw error; }
  };
  return {
    load,
    save(id, input, module, output, mode) {
      const task = pending.then(async () => {
        await mkdir(directory, { recursive: true, mode: 0o700 });
        const previous = await load(id);
        const record = { id, created_at: previous?.created_at || new Date().toISOString(), updated_at: new Date().toISOString(), input: { ...previous?.input, ...input }, outputs: { ...previous?.outputs, [module]: { mode, data: output } } };
        const temporary = `${fileFor(id)}.${randomUUID()}.tmp`;
        await writeFile(temporary, JSON.stringify(record, null, 2), { mode: 0o600 });
        await rename(temporary, fileFor(id));
      });
      pending = task.catch(() => {});
      return task;
    },
  };
}
