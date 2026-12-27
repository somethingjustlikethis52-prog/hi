import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_PATH = process.env.DATABASE_URL || path.join(process.cwd(), "data", "orders.db");

let db: Database.Database | null = null;

export function getDb() {
  if (!db) {
    // Ensure data directory exists
    const dataDir = path.dirname(DB_PATH);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    db = new Database(DB_PATH);

    // Create orders table if it doesn't exist
    db.exec(`
      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        child_name TEXT NOT NULL,
        child_age INTEGER NOT NULL,
        achievement TEXT NOT NULL,
        pet_or_wish TEXT,
        email TEXT NOT NULL,
        add_call INTEGER DEFAULT 0,
        add_second_child INTEGER DEFAULT 0,
        second_child_name TEXT,
        second_child_age INTEGER,
        total_amount REAL NOT NULL,
        currency TEXT DEFAULT 'USD',
        payment_status TEXT DEFAULT 'pending',
        waffo_order_id TEXT,
        checkout_session_id TEXT,
        video_url TEXT,
        video_expires_at TEXT,
        delivered_at TEXT,
        retry_count INTEGER DEFAULT 0,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now'))
      )
    `);
  }
  return db;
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
  payment_status: "pending" | "paid" | "generating" | "delivered" | "failed";
  waffo_order_id?: string;
  checkout_session_id?: string;
  video_url?: string;
  video_expires_at?: string;
  delivered_at?: string;
  retry_count: number;
  created_at: string;
  updated_at: string;
}

export function createOrder(order: Order) {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO orders (
      id, child_name, child_age, achievement, pet_or_wish, email,
      add_call, add_second_child, second_child_name, second_child_age,
      total_amount, currency, payment_status, waffo_order_id, checkout_session_id
    ) VALUES (
      @id, @child_name, @child_age, @achievement, @pet_or_wish, @email,
      @add_call, @add_second_child, @second_child_name, @second_child_age,
      @total_amount, @currency, @payment_status, @waffo_order_id, @checkout_session_id
    )
  `);

  stmt.run({
    id: order.id,
    child_name: order.child_name,
    child_age: order.child_age,
    achievement: order.achievement,
    pet_or_wish: order.pet_or_wish || null,
    email: order.email,
    add_call: order.add_call ? 1 : 0,
    add_second_child: order.add_second_child ? 1 : 0,
    second_child_name: order.second_child_name || null,
    second_child_age: order.second_child_age || null,
    total_amount: order.total_amount,
    currency: order.currency,
    payment_status: order.payment_status,
    waffo_order_id: order.waffo_order_id || null,
    checkout_session_id: order.checkout_session_id || null,
  });
}

export function getOrder(id: string): Order | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(id) as any;
  if (!row) return null;

  return {
    ...row,
    add_call: row.add_call === 1,
    add_second_child: row.add_second_child === 1,
  };
}

export function updateOrderStatus(id: string, status: Order["payment_status"], updates?: Partial<Order>) {
  const db = getDb();
  const fields = ["payment_status = @status", "updated_at = datetime('now')"];
  const params: any = { status, id };

  if (updates?.waffo_order_id) {
    fields.push("waffo_order_id = @waffo_order_id");
    params.waffo_order_id = updates.waffo_order_id;
  }
  if (updates?.checkout_session_id) {
    fields.push("checkout_session_id = @checkout_session_id");
    params.checkout_session_id = updates.checkout_session_id;
  }
  if (updates?.video_url) {
    fields.push("video_url = @video_url");
    params.video_url = updates.video_url;
  }

  db.prepare(`UPDATE orders SET ${fields.join(", ")} WHERE id = @id`).run(params);
}

export function getAllOrders(): Order[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all() as any[];

  return rows.map(row => ({
    ...row,
    add_call: row.add_call === 1,
    add_second_child: row.add_second_child === 1,
  }));
}
