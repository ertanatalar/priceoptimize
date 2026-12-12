type SqlValue = string | number | boolean | null | Date;

export class DatabaseRequestError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

export function mysqlConfigured() {
  return Boolean(process.env.MYSQL_HTTP_URL && process.env.MYSQL_HTTP_TOKEN);
}

function configuration() {
  const url = process.env.MYSQL_HTTP_URL?.replace(/\/$/, '');
  const token = process.env.MYSQL_HTTP_TOKEN;
  if (!url || !token) throw new Error('MySQL bağlantısı henüz yapılandırılmadı.');
  return { url, token };
}

async function request<T>(path: string, body: unknown, timeoutMs = 15000): Promise<T> {
  const { url, token } = configuration();
  const response = await fetch(`${url}${path}`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
    signal: AbortSignal.timeout(timeoutMs),
  });
  const payload = await response.json() as { error?: string } & T;
  if (!response.ok) throw new DatabaseRequestError(payload.error || 'MySQL işlemi başarısız.', response.status);
  return payload;
}

export async function query<T extends Record<string, unknown>>(sql: string, params: SqlValue[] = [], timeoutMs = 15000) {
  const result = await request<{ rows: T[] }>('/v1/query', { sql, params }, timeoutMs);
  return result.rows;
}

export async function execute(sql: string, params: SqlValue[] = []) {
  return request<{ rows: unknown }>('/v1/query', { sql, params });
}

export async function transaction(statements: Array<{ sql: string; params?: SqlValue[] }>, options?: { sourceQuota: { organizationId: string } }) {
  return request<{ status: 'ok' }>(options?.sourceQuota ? '/v1/source-transaction' : '/v1/transaction', { statements, ...options });
}

export async function notifyBrowserChanges(payload: {
  organizationId: string;
  clientId: number;
  changes: string[];
}) {
  return request<{ status: 'sent' | 'skipped'; messageId?: string | null }>(
    '/v1/browser-notify',
    payload,
  );
}
