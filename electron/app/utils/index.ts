import net from 'net'
import treeKill from 'tree-kill'
import { getTempDir, getUserConfigPath, localhost } from './constants'

export function setupEnv(fastApiPort: number, nextjsPort: number) {
  const { app } = require('electron');
  process.env.APP_VERSION = app.getVersion();
  process.env.SENTRY_RELEASE = process.env.SENTRY_RELEASE || `T0 Office-electron@${process.env.APP_VERSION}`;
  process.env.SENTRY_ENVIRONMENT = process.env.SENTRY_ENVIRONMENT || (app.isPackaged ? 'production' : 'development');
  const tempDir = getTempDir();
  const userConfigPath = getUserConfigPath();
  process.env.NEXT_PUBLIC_FAST_API = `${localhost}:${fastApiPort}`;
  // Next.js server components, route handlers, and proxy middleware use the
  // internal URL at runtime. In Electron it is the same loopback origin as the
  // browser-facing FastAPI URL; Docker assigns its own value in start.js.
  process.env.FAST_API_INTERNAL_URL = process.env.NEXT_PUBLIC_FAST_API;
  process.env.TEMP_DIRECTORY = tempDir;
  process.env.NEXT_PUBLIC_URL = `${localhost}:${nextjsPort}`;

  // Set environment variables for NextJS API routes
  process.env.USER_CONFIG_PATH = userConfigPath;
}


export function killProcess(pid: number, signal: NodeJS.Signals = "SIGTERM") {
  return new Promise((resolve, reject) => {
    treeKill(pid, signal, (err: any) => {
      if (err) {
        console.error(`Error killing process ${pid}:`, err)
        reject(err)
      } else {
        console.log(`Process ${pid} killed (${signal})`)
        resolve(true)
      }
    })
  })
}

export async function findUnusedPorts(startPort: number = 41000, count: number = 2): Promise<number[]> {
  const ports: number[] = [];
  console.log(`Finding ${count} unused ports starting from ${startPort}`);

  const isPortAvailable = (candidate: number, reserved: number[]): Promise<boolean> => {
    return new Promise((resolve) => {
      if (reserved.includes(candidate)) {
        resolve(false);
        return;
      }

      const probe = net.createConnection({ host: '127.0.0.1', port: candidate });
      let settled = false;
      const finish = (available: boolean) => {
        if (settled) return;
        settled = true;
        probe.destroy();
        resolve(available);
      };
      probe.setTimeout(300);
      probe.once('connect', () => finish(false));
      probe.once('timeout', () => finish(false));
      probe.once('error', (error: NodeJS.ErrnoException) => {
        if (error.code !== 'ECONNREFUSED') {
          finish(false);
          return;
        }

        const server = net.createServer();
        server.once('error', () => finish(false));
        server.once('listening', () => server.close(() => finish(true)));
        server.listen(candidate, '127.0.0.1');
      });
    });
  };

  let currentPort = startPort;
  while (ports.length < count) {
    if (await isPortAvailable(currentPort, ports)) {
      ports.push(currentPort);
    }
    currentPort++;
  }

  return ports;
}


export function sanitizeFilename(filename: string): string {
  return filename.replace(/[\\/:*?"<>|]/g, '_');
}
