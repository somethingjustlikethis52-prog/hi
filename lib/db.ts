import { neon } from '@neondatabase/serverless';

// Initialize Neon client
let sql: any = null;

function getSql() {
  if (!sql) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error(
        'DATABASE_URL not configured. Please set DATABASE_URL in environment variables.'
      );
    }
    sql = neon(connectionString);
  }
  return sql;
}

export interface Order {
  id: string;
  child_name: string;
  child_age: number;
  achievement: string;
  pet_or_wish?: string;
  email: string;
  add_call: boolean;
  add_second_child: boolean;
  second_child_name?: string;
  second_child_age?: number;
  total_amount: number;
  currency: string;
  payment_status: 'pending' | 'paid' | 'generating' | 'delivered' | 'failed';
  waffo_order_id?: string;
  checkout_session_id?: string;
  video_url?: string;
  video_expires_at?: string;
  delivered_at?: string;
  retry_count: number;
  created_at: string;
  updated_at: string;
}

export async function initializeDatabase() {
  const sql = getSql();

  // Create orders table if it doesn't exist
  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      child_name TEXT NOT NULL,
      child_age INTEGER NOT NULL,
      achievement TEXT NOT NULL,
      pet_or_wish TEXT,
      email TEXT NOT NULL,
      add_call BOOLEAN DEFAULT FALSE,
      add_second_child BOOLEAN DEFAULT FALSE,
      second_child_name TEXT,
      second_child_age INTEGER,
      total_amount DECIMAL(10, 2) NOT NULL,
      currency TEXT DEFAULT 'USD',
      payment_status TEXT DEFAULT 'pending',
      waffo_order_id TEXT,
      checkout_session_id TEXT,
      video_url TEXT,
      video_expires_at TEXT,
      delivered_at TEXT,
      retry_count INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
}

export async function createOrder(order: Order): Promise<void> {
  const sql = getSql();

  await sql`
    INSERT INTO orders (
      id, child_name, child_age, achievement, pet_or_wish, email,
      add_call, add_second_child, second_child_name, second_child_age,
      total_amount, currency, payment_status, waffo_order_id, checkout_session_id,
      created_at, updated_at
    ) VALUES (
      ${order.id},
      ${order.child_name},
      ${order.child_age},
      ${order.achievement},
      ${order.pet_or_wish || null},
      ${order.email},
      ${order.add_call},
      ${order.add_second_child},
      ${order.second_child_name || null},
      ${order.second_child_age || null},
      ${order.total_amount},
      ${order.currency},
      ${order.payment_status},
      ${order.waffo_order_id || null},
      ${order.checkout_session_id || null},
      ${order.created_at || new Date().toISOString()},
      ${order.updated_at || new Date().toISOString()}
    )
  `;
}

export async function getOrder(id: string): Promise<Order | null> {
  const sql = getSql();
  const result = await sql`SELECT * FROM orders WHERE id = ${id}`;
  const rows = result as any[];

  if (rows.length === 0) return null;

  const row = rows[0];
  return {
    ...row,
    add_call: Boolean(row.add_call),
    add_second_child: Boolean(row.add_second_child),
    total_amount: Number(row.total_amount),
    child_age: Number(row.child_age),
    second_child_age: row.second_child_age ? Number(row.second_child_age) : undefined,
    retry_count: Number(row.retry_count),
  };
}

export async function updateOrderStatus(
  id: string,
  status: Order['payment_status'],
  updates?: Partial<Order>
): Promise<void> {
  const sql = getSql();

  const updateFields: string[] = ['payment_status = $2', 'updated_at = CURRENT_TIMESTAMP'];
  const params: any[] = [id, status];
  let paramIndex = 3;

  if (updates?.waffo_order_id) {
    updateFields.push(`waffo_order_id = $${paramIndex}`);
    params.push(updates.waffo_order_id);
    paramIndex++;
  }
  if (updates?.checkout_session_id) {
    updateFields.push(`checkout_session_id = $${paramIndex}`);
    params.push(updates.checkout_session_id);
    paramIndex++;
  }
  if (updates?.video_url) {
    updateFields.push(`video_url = $${paramIndex}`);
    params.push(updates.video_url);
    paramIndex++;
  }

  const query = `UPDATE orders SET ${updateFields.join(', ')} WHERE id = $1`;
  await sql.query(query, params);
}

export async function getAllOrders(): Promise<Order[]> {
  const sql = getSql();
  const result = await sql`SELECT * FROM orders ORDER BY created_at DESC`;
  const rows = result as any[];

  return rows.map((row: any) => ({
    ...row,
    add_call: Boolean(row.add_call),
    add_second_child: Boolean(row.add_second_child),
    total_amount: Number(row.total_amount),
    child_age: Number(row.child_age),
    second_child_age: row.second_child_age ? Number(row.second_child_age) : undefined,
    retry_count: Number(row.retry_count),
  }));
}

export async function getDb() {
  // Initialize database on first call
  await initializeDatabase();
  return getSql();
}
