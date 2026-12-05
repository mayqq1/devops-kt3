const { Client } = require('pg');

const databaseAvailable = Boolean(process.env.DB_HOST);

(databaseAvailable ? describe : describe.skip)('PostgreSQL service', () => {
  test('accepts a database connection', async () => {
    const client = new Client({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });

    await client.connect();
    const result = await client.query('SELECT 1 AS connected');
    await client.end();

    expect(result.rows[0].connected).toBe(1);
  });
});
