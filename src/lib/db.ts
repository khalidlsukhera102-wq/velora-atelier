import postgres from "postgres";

export interface SubscriberRecord {
  id: string;
  email: string;
  subscribed_at: Date;
  source: string;
  status: string;
}

// Global cache for serverless & Next.js hot-reload persistence
const globalForDb = global as unknown as {
  sqlClient?: ReturnType<typeof postgres>;
  tableInitialized?: boolean;
};

/**
 * Checks if DATABASE_URL is configured and non-empty
 */
export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL;
  return Boolean(url && url.trim() !== "" && url.startsWith("postgres"));
}

/**
 * Returns a shared, pooled PostgreSQL client instance
 */
export function getDbClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString || connectionString.trim() === "") {
    return null;
  }

  if (!globalForDb.sqlClient) {
    globalForDb.sqlClient = postgres(connectionString.trim(), {
      ssl: connectionString.includes("localhost") ? false : "require",
      prepare: false, // Compatible with both direct connections and Supabase Transaction Pooler (port 6543)
      max: 10,
      idle_timeout: 20,
      connect_timeout: 10,
      onnotice: () => {}, // Suppress non-critical postgres notices
    });
  }

  return globalForDb.sqlClient;
}

/**
 * Ensures the subscribers table exists in Supabase PostgreSQL
 */
export async function ensureSubscribersTable(): Promise<boolean> {
  if (globalForDb.tableInitialized) return true;

  const sql = getDbClient();
  if (!sql) return false;

  try {
    await sql`
      CREATE TABLE IF NOT EXISTS subscribers (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        subscribed_at TIMESTAMPTZ DEFAULT NOW(),
        source TEXT DEFAULT 'website_footer',
        status TEXT DEFAULT 'active'
      );
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_subscribers_email ON subscribers(email);
    `;

    globalForDb.tableInitialized = true;
    return true;
  } catch (error) {
    console.error("[Database] Auto-migration error initializing subscribers table:", error);
    return false;
  }
}

/**
 * Adds a new subscriber to Supabase PostgreSQL.
 * Catches PostgreSQL 23505 (unique_violation) to prevent duplicates atomically.
 */
export async function addSubscriberToDatabase(
  email: string,
  source: string = "website_footer"
): Promise<{
  success: boolean;
  isDuplicate?: boolean;
  subscriber?: SubscriberRecord;
  error?: string;
}> {
  const sql = getDbClient();
  if (!sql) {
    return { success: false, error: "Database connection is not configured." };
  }

  try {
    await ensureSubscribersTable();

    const normalized = email.trim().toLowerCase();

    const [row] = await sql<SubscriberRecord[]>`
      INSERT INTO subscribers (email, source, status)
      VALUES (${normalized}, ${source}, 'active')
      RETURNING id, email, subscribed_at, source, status
    `;

    return {
      success: true,
      subscriber: row,
    };
  } catch (err: any) {
    // PostgreSQL error code 23505 = unique_violation
    if (err?.code === "23505" || err?.message?.toLowerCase().includes("unique constraint")) {
      return {
        success: false,
        isDuplicate: true,
        error: "This email is already registered for L'Atelier Privé invitations.",
      };
    }

    console.error("[Database] Subscriber insertion error:", err);
    return {
      success: false,
      error: "Database error recording subscription.",
    };
  }
}

/**
 * Checks if an email is already present in Supabase PostgreSQL
 */
export async function checkSubscriberExists(email: string): Promise<boolean> {
  const sql = getDbClient();
  if (!sql) return false;

  try {
    await ensureSubscribersTable();
    const normalized = email.trim().toLowerCase();

    const [existing] = await sql`
      SELECT id FROM subscribers WHERE email = ${normalized} LIMIT 1
    `;

    return Boolean(existing);
  } catch (err) {
    console.warn("[Database] Check subscriber existence check warning:", err);
    return false;
  }
}
