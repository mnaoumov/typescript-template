import { DEPENDENCY_CHECK_SCRIPT_NAME } from '@mnaoumov/typescript-dev-toolkit/check-dependencies';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  describe,
  expect,
  it
} from 'vitest';

/*
 * A project generated from this template is born opted in to the toolkit's dependency check: it defines the script the
 * toolkit's gate looks for, and that script exists. This pins both, so the template cannot drop the opt-in unnoticed.
 */
const REPOSITORY_ROOT = join(import.meta.dirname, '..');

interface PackageJson {
  readonly scripts?: Readonly<Record<string, string>>;
}

describe('dependency check opt-in', () => {
  it('defines the check:dependencies script', async () => {
    const packageJson = JSON.parse(await readFile(join(REPOSITORY_ROOT, 'package.json'), 'utf-8')) as PackageJson;
    expect(packageJson.scripts?.[DEPENDENCY_CHECK_SCRIPT_NAME]).toBe('jiti scripts/check-dependencies.ts');
  });

  it('ships the script it runs', () => {
    expect(existsSync(join(REPOSITORY_ROOT, 'scripts', 'check-dependencies.ts'))).toBe(true);
  });
});
