export const formatDate = (d) => new Date(d).toLocaleDateString('en-IN');
export const shortText = (t, n = 100) => t.length > n ? t.slice(0, n) + '...' : t;