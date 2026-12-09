const aliases = new Map([
    ["باكج", "بكج"],
    ["باكجات", "بكجات"],
    ["باكيج", "بكج"],
    ["باكيجات", "بكجات"],
    ["شوكلاطه", "شوكولاته"],
    ["شكولاته", "شوكولاته"],
    ["شيكولاته", "شوكولاته"],
    ["شوكولا", "شوكولاته"],
]);

export function normalizeSearch(value = "") {
    return String(value ?? "")
        .normalize("NFKC")
        .toLowerCase()
        .replace(/\p{M}|ـ/gu, "")
        .replace(/[أإآٱ]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .replace(/[٠-٩]/g, (digit) =>
            String(digit.charCodeAt(0) - 0x660)
        )
        .replace(/[۰-۹]/g, (digit) =>
            String(digit.charCodeAt(0) - 0x6f0)
        )
        .replace(/[^\p{L}\p{N}]+/gu, " ")
        .trim()
        .split(/\s+/)
        .map((word) => aliases.get(word) ?? word)
        .join(" ");
}

function editDistance(a, b) {
    const dp = Array.from(
        { length: a.length + 1 },
        () => Array(b.length + 1).fill(0)
    );

    for (let i = 0; i <= a.length; i++) {
        dp[i][0] = i;
    }

    for (let j = 0; j <= b.length; j++) {
        dp[0][j] = j;
    }

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] +
                (a[i - 1] === b[j - 1] ? 0 : 1)
            );

            if (
                i > 1 &&
                j > 1 &&
                a[i - 1] === b[j - 2] &&
                a[i - 2] === b[j - 1]
            ) {
                dp[i][j] = Math.min(
                    dp[i][j],
                    dp[i - 2][j - 2] + 1
                );
            }
        }
    }

    return dp[a.length][b.length];
}

function wordMatches(query, word) {
    if (query === word) return true;

    if (/\d/.test(query) || /\d/.test(word)) {
        return false;
    }

    if (
        word.startsWith(query) ||
        (query.length >= 3 && word.includes(query))
    ) {
        return true;
    }

    if (query.length < 4 || word.length < 3) {
        return false;
    }

    const limit = query.length >= 7 ? 2 : 1;

    return (
        Math.abs(query.length - word.length) <= limit &&
        editDistance(query, word) <= limit
    );
}

export function matchesSearch(text, query) {
    const normalizedQuery = normalizeSearch(query);

    if (!normalizedQuery) return true;

    const words = normalizeSearch(text)
        .split(" ")
        .filter(Boolean);

    return normalizedQuery
        .split(" ")
        .every((term) =>
            words.some((word) => wordMatches(term, word))
        );
}