export const api = async (path, method = 'GET', body) => { const token = sessionStorage.getItem('nyaya_token'); const res = await fetch('/api' + path, { method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, ...(body !== undefined ? { body: JSON.stringify(body) } : {}) }); let data; try {
    data = await res.json();
}
catch {
    throw Error('API unavailable. Start the backend and MySQL.');
} if (!res.ok)
    throw Error(data.message || 'Request failed'); return data; };
