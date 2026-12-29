import * as path from 'path';

export const MERGE_MS = 800;

/**
 * Explorer starts Tactio once per selected file, so the file menu's launches arrive one by one.
 * Files that keep arriving within MERGE_MS of each other become one selection per parent folder.
 */
export class FileSelection {
    private pending = new Map<string, Set<string>>();
    private timer: ReturnType<typeof setTimeout> | undefined;

    constructor(
        private ready: (dir: string, files: string[]) => void,
        private wait = MERGE_MS,
        private pathLib: typeof path = path
    ) {}

    add(file: string) {
        const dir = this.pathLib.dirname(file);
        const names = this.pending.get(dir) ?? new Set<string>();
        names.add(this.pathLib.basename(file));
        this.pending.set(dir, names);
        if (this.timer) clearTimeout(this.timer);
        this.timer = setTimeout(() => this.flush(), this.wait);
    }

    flush() {
        if (this.timer) clearTimeout(this.timer);
        this.timer = undefined;
        const groups = [...this.pending];
        this.pending.clear();
        for (const [dir, names] of groups) this.ready(dir, [...names].sort((a, b) => a.localeCompare(b)));
    }
}
