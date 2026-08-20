export function pickFormat(flags, defaultFormat = 'kv') {
    const f = flags['format'];
    if (f === 'json' || f === 'kv' || f === 'table')
        return f;
    if (f === undefined || f === true)
        return defaultFormat;
    throw new Error(`Unknown --format value: ${String(f)}`);
}
export function emitKV(records) {
    for (const [k, v] of Object.entries(records)) {
        if (v === undefined)
            continue;
        // Use base64 for safe transport of multiline values? The composite
        // action handles single-line values fine; multiline is rare in our
        // outputs. Keep it readable here.
        const s = String(v);
        process.stdout.write(`${k}=${s}\n`);
    }
}
export function emitJSON(value) {
    process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}
export function emitTable(headers, rows) {
    const widths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => (r[i] ?? '').length)));
    const fmt = (cells) => cells.map((c, i) => c.padEnd(widths[i] ?? 0)).join('  ');
    process.stdout.write(`${fmt(headers)}\n`);
    process.stdout.write(`${widths.map((w) => '-'.repeat(w)).join('  ')}\n`);
    for (const r of rows) {
        process.stdout.write(`${fmt(r)}\n`);
    }
}
//# sourceMappingURL=output.js.map