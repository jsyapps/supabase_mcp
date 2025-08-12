# Tutoring CRM MCP Server

An MCP (Model Context Protocol) server that provides tools for interacting with a Supabase database.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment file and configure:
   ```bash
   cp .env.example .env
   ```

3. Update `.env` with your Supabase credentials:
   - `SUPABASE_URL`: Your Supabase project URL
   - `SUPABASE_ANON_KEY`: Your Supabase anonymous key (for read operations)
   - `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase service role key (for admin operations)

4. Build the project:
   ```bash
   npm run build
   ```

5. Run the server:
   ```bash
   npm start
   ```

## Available Tools

- `supabase_query`: Query data from Supabase tables
- `supabase_insert`: Insert new records
- `supabase_update`: Update existing records
- `supabase_delete`: Delete records

## Development

Run in development mode:
```bash
npm run dev
```