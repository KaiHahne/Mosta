/**
 * Minimal, hand-rolled polyfills for the legacy device floor declared in the
 * package.json `browserslist` (iOS/Safari 12+, Android WebView/Chromium 60+).
 *
 * Next.js only polyfills fetch/URL/Object.assign by itself, so the handful of
 * ES2019–ES2022 runtime APIs used by this app are shimmed here without pulling
 * in core-js. Every shim is feature-detected and only installed when missing,
 * so modern browsers never pay for it. The module is side-effect-only and must
 * be imported once from the root layout before any other module runs.
 */

function define(target: object, key: PropertyKey, value: unknown): void {
  if (key in target) return;
  try {
    Object.defineProperty(target, key, { value, writable: true, configurable: true });
  } catch {
    // Frozen built-ins are left untouched; the app degrades gracefully.
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** ES2022 Array.prototype.at — missing on Safari < 15.4. */
if (!Array.prototype.at) {
  define(Array.prototype, "at", function at(this: unknown[], index: number): unknown {
    const length = this.length;
    const relative = Math.trunc(index);
    const resolved = relative < 0 ? length + relative : relative;
    return resolved >= 0 && resolved < length ? this[resolved] : undefined;
  });
}

/** ES2019 Object.fromEntries — missing on Safari < 12.1. */
if (!Object.fromEntries) {
  define(
    Object,
    "fromEntries",
    function fromEntries(
      entries: Iterable<readonly [PropertyKey, unknown]>,
    ): Record<string, unknown> {
      const result: Record<string, unknown> = {};
      for (const entry of entries) {
        if (entry.length >= 2) result[String(entry[0])] = entry[1];
      }
      return result;
    },
  );
}

/** ES2019 Array.prototype.flat — missing on Safari < 12. */
if (!Array.prototype.flat) {
  define(Array.prototype, "flat", function flat(this: unknown[], depth = 1): unknown[] {
    const result: unknown[] = [];
    const walk = (items: unknown[], level: number): void => {
      for (const item of items) {
        if (Array.isArray(item) && level < depth) walk(item, level + 1);
        else result.push(item);
      }
    };
    walk(this, 0);
    return result;
  });
}

/** ES2021 String.prototype.replaceAll — missing on Safari < 13. */
if (!String.prototype.replaceAll) {
  define(
    String.prototype,
    "replaceAll",
    function replaceAll(this: string, searchValue: string | RegExp, replaceValue: string): string {
      if (typeof searchValue === "string") {
        if (searchValue === "") return this;
        return this.replace(new RegExp(escapeRegExp(searchValue), "g"), replaceValue);
      }
      const flags = searchValue.flags.includes("g") ? searchValue.flags : `${searchValue.flags}g`;
      return this.replace(new RegExp(searchValue.source, flags), replaceValue);
    },
  );
}

/** ES2020 String.prototype.matchAll — missing on Safari < 13. */
if (!String.prototype.matchAll) {
  define(
    String.prototype,
    "matchAll",
    function matchAll(this: string, regexp: RegExp): IterableIterator<RegExpMatchArray> {
      const flags = regexp.flags.includes("g") ? regexp.flags : `${regexp.flags}g`;
      const global = new RegExp(regexp.source, flags);
      const matches: RegExpMatchArray[] = [];
      let match: RegExpExecArray | null;
      while ((match = global.exec(this)) !== null) {
        matches.push(match as RegExpMatchArray);
        if (match.index === global.lastIndex) global.lastIndex += 1;
      }
      return matches[Symbol.iterator]();
    },
  );
}

/** ES2019 Promise.allSettled — missing on Safari < 13. */
if (!Promise.allSettled) {
  define(Promise, "allSettled", function allSettled(promises: Iterable<Promise<unknown>>): Promise<
    PromiseSettledResult<unknown>[]
  > {
    return Promise.all(
      Array.from(promises).map((promise) =>
        Promise.resolve(promise).then(
          (value): PromiseSettledResult<unknown> => ({ status: "fulfilled", value }),
          (reason): PromiseSettledResult<unknown> => ({ status: "rejected", reason }),
        ),
      ),
    );
  });
}

export {};
