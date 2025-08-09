
import { sql } from '@vercel/postgres';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const { name, walletAddress } = req.body;

      if (!name || !walletAddress) {
        return res.status(400).json({ error: 'Name and wallet address are required.' });
      }

      // Create table if it doesn't exist
      await sql`
        CREATE TABLE IF NOT EXISTS whitelist (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          wallet_address VARCHAR(255) NOT NULL UNIQUE,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );
      `;

      // Insert new entry
      await sql`
        INSERT INTO whitelist (name, wallet_address)
        VALUES (${name}, ${walletAddress});
      `;

      return res.status(200).json({ message: 'Successfully added to whitelist!' });
    } catch (error) {
      console.error(error);
      // Handle unique constraint violation
      if (error.code === '23505') {
        return res.status(409).json({ error: 'This wallet address is already on the whitelist.' });
      }
      return res.status(500).json({ error: 'An internal error occurred.' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
