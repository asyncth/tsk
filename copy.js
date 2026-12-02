function copy(obj, seen = new WeakMap()) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (seen.has(obj)) return seen.get(obj);

    if (obj instanceof Date) return new Date(obj);
    if (obj instanceof RegExp) return new RegExp(obj.source, obj.flags);

    if (obj instanceof Map) {
        const result = new Map();
        seen.set(obj, result);
        obj.forEach((value, key) => result.set(copy(key, seen), copy(value, seen)));
        return result;
    }

    if (obj instanceof Set) {
        const result = new Set();
        seen.set(obj, result);
        obj.forEach(value => result.add(copy(value, seen)));
        return result;
    }

    const result = Array.isArray(obj) ? [] : Object.create(Object.getPrototypeOf(obj));
    seen.set(obj, result);

    for (const key of Reflect.ownKeys(obj)) {
        result[key] = copy(obj[key], seen);
    }

    return result;
}
