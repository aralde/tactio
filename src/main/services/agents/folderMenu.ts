const ROOT = 'HKCU\\Software\\Classes\\Directory';

export const MENU_LABEL = 'Ask the agent to…';
export const FILE_MENU_LABEL = 'Ask the agent about these files…';

// Right-clicking a folder passes it as %1; right-clicking the empty space inside one passes it as %V.
export const MENU_KEYS = [
    { key: `${ROOT}\\shell\\Tactio`, placeholder: '%1', flag: '--agent', label: MENU_LABEL },
    { key: `${ROOT}\\Background\\shell\\Tactio`, placeholder: '%V', flag: '--agent', label: MENU_LABEL },
    { key: 'HKCU\\Software\\Classes\\*\\shell\\Tactio', placeholder: '%1', flag: '--agent-file', label: FILE_MENU_LABEL }
];

/** The launch command: the exe alone when packaged, or electron plus the app path in development. */
export function menuCommand(exe: string, appArg: string | undefined, placeholder: string, flag = '--agent'): string {
    const app = appArg ? ` "${appArg}"` : '';
    // `--agent="…"` keeps the folder attached to the flag; Chromium moves loose arguments after its own switches.
    return `"${exe}"${app} ${flag}="${placeholder}"`;
}

/** `reg` invocations that add the menu entries. */
export function addMenuCalls(exe: string, appArg?: string): string[][] {
    return MENU_KEYS.flatMap(({ key, placeholder, flag, label }) => [
        ['add', key, '/ve', '/d', label, '/f'],
        ['add', key, '/v', 'Icon', '/d', exe, '/f'],
        // Explorer hides a verb on selections of more than 15 files unless it is a Player.
        ...(flag === '--agent-file' ? [['add', key, '/v', 'MultiSelectModel', '/d', 'Player', '/f']] : []),
        ['add', `${key}\\command`, '/ve', '/d', menuCommand(exe, appArg, placeholder, flag), '/f']
    ]);
}

export function removeMenuCalls(): string[][] {
    return MENU_KEYS.map(({ key }) => ['delete', key, '/f']);
}
