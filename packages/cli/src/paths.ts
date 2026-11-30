import { homedir } from "node:os";
import { join, resolve } from "node:path";

export function forgeProjectStateRoot(projectRoot: string): string {
  return resolve(projectRoot, ".forge");
}

/** Persistent state owned by the installed Host, outside every author project and Runtime Profile. */
export function forgeHostStateRoot(options: {
  readonly env?: NodeJS.ProcessEnv;
  readonly platform?: NodeJS.Platform;
  readonly home?: string;
} = {}): string {
  const env = options.env ?? process.env;
  const override = env.FORGE_STATE_HOME;
  if (override !== undefined && override.trim().length > 0) return resolve(override);
  const platform = options.platform ?? process.platform;
  const home = options.home ?? homedir();
  if (platform === "darwin") return join(home, "Library", "Application Support", "Forge");
  if (platform === "win32") {
    const local = env.LOCALAPPDATA;
    return join(local === undefined || local.trim().length === 0
      ? join(home, "AppData", "Local")
      : local, "Forge");
  }
  const state = env.XDG_STATE_HOME;
  return join(state === undefined || state.trim().length === 0
    ? join(home, ".local", "state")
    : state, "forge");
}
