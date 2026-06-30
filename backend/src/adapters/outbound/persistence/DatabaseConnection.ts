import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'payu_node_db',
  user: process.env.DB_USER || 'payu_user',
  password: process.env.DB_PASS || 'payu_pass',
});

export default pool;
