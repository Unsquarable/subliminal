import { join } from 'path';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { execSync } from 'child_process';

const PARAMS_REL_PATH = 'src/config/oracleParams.json';

function readJsonSafe(filePath, fallback = {}) {
    try {
        if (!existsSync(filePath)) return fallback;
        return JSON.parse(readFileSync(filePath, 'utf-8'));
    } catch {
        return fallback;
    }
}

function getShortGitHash(rootDir) {
    try {
        return execSync('git rev-parse --short HEAD', {
            cwd: rootDir,
            stdio: ['ignore', 'pipe', 'ignore']
        })
            .toString()
            .trim();
    } catch {
        return 'local';
    }
}

/**
 * Returns Vite `define` entries injecting static build & parameter version metadata
 * into both dev and production builds.
 */
export function getBuildVersionDefines(rootDir) {
    const pkg = readJsonSafe(join(rootDir, 'package.json'), { version: '0.0.0' });
    const params = readJsonSafe(join(rootDir, PARAMS_REL_PATH), { paramVersion: 'unversioned' });
    const gitHash = getShortGitHash(rootDir);

    const buildInfo = {
        appVersion: pkg.version || '0.0.0',
        paramVersion: params.paramVersion || 'unversioned',
        paramsUpdatedAt: params.updatedAt || null,
        gitHash,
        builtAt: new Date().toISOString()
    };

    return {
        __SUBLIMINAL_BUILD_INFO__: JSON.stringify(buildInfo)
    };
}

/**
 * Dev-only Vite middleware plugin that lets the Episodes Finetuning Studio
 * persist tuned parameters directly into `src/config/oracleParams.json`.
 * Never included in production bundles.
 */
export function oracleParamsDevPlugin(rootDir) {
    const paramsPath = join(rootDir, PARAMS_REL_PATH);

    return {
        name: 'oracle-params-dev-persistence',
        apply: 'serve',
        configureServer(server) {
            server.middlewares.use('/__dev/oracle-params', (req, res, next) => {
                if (req.method === 'GET') {
                    const current = readJsonSafe(paramsPath, {});
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ ok: true, params: current, path: PARAMS_REL_PATH }));
                    return;
                }

                if (req.method !== 'POST') {
                    next();
                    return;
                }

                let body = '';
                req.on('data', (chunk) => {
                    body += chunk;
                    if (body.length > 512 * 1024) {
                        res.statusCode = 413;
                        res.end(JSON.stringify({ ok: false, error: 'Payload too large' }));
                        req.destroy();
                    }
                });

                req.on('end', () => {
                    try {
                        const parsed = JSON.parse(body || '{}');
                        if (!parsed || typeof parsed !== 'object' || !parsed.pacing || !parsed.readingGate) {
                            res.statusCode = 400;
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ ok: false, error: 'Invalid oracleParams schema' }));
                            return;
                        }

                        const nextPayload = {
                            schemaVersion: parsed.schemaVersion || 1,
                            paramVersion: String(parsed.paramVersion || '1.4.0-p1').trim(),
                            updatedAt: new Date().toISOString(),
                            notes: typeof parsed.notes === 'string' ? parsed.notes : '',
                            pacing: parsed.pacing,
                            cognitiveState: parsed.cognitiveState,
                            readingGate: parsed.readingGate,
                            reactionWindow: parsed.reactionWindow,
                            cardSelection: parsed.cardSelection,
                            eye: parsed.eye,
                            handGestures: parsed.handGestures,
                            prompts: parsed.prompts
                        };

                        writeFileSync(paramsPath, `${JSON.stringify(nextPayload, null, 2)}\n`, 'utf-8');
                        res.statusCode = 200;
                        res.setHeader('Content-Type', 'application/json');
                        res.end(JSON.stringify({ ok: true, params: nextPayload, path: PARAMS_REL_PATH }));
                    } catch (err) {
                        res.statusCode = 500;
                        res.setHeader('Content-Type', 'application/json');
                        res.end(JSON.stringify({ ok: false, error: err?.message || 'Failed to write params file' }));
                    }
                });
            });
        }
    };
}
