import { createClient, SupabaseClient } from '@supabase/supabase-js';

export class SupabaseService {
  private client: SupabaseClient;

  constructor() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Missing Supabase credentials. Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY');
    }

    // Debug output to stderr to avoid interfering with MCP protocol
    console.error('Connecting to Supabase URL:', supabaseUrl);
    this.client = createClient(supabaseUrl, supabaseKey);
  }

  getClient(): SupabaseClient {
    return this.client;
  }

  async query(table: string, options?: {
    select?: string;
    filter?: Record<string, any>;
    limit?: number;
    orderBy?: { column: string; ascending?: boolean };
  }) {
    let query = this.client.from(table).select(options?.select || '*');

    if (options?.filter) {
      Object.entries(options.filter).forEach(([key, value]) => {
        query = query.eq(key, value);
      });
    }

    if (options?.orderBy) {
      query = query.order(options.orderBy.column, { ascending: options.orderBy.ascending ?? true });
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    return await query;
  }

  async insert(table: string, data: Record<string, any> | Record<string, any>[]) {
    return await this.client.from(table).insert(data);
  }

  async update(table: string, data: Record<string, any>, filter: Record<string, any>) {
    let query = this.client.from(table).update(data);
    
    Object.entries(filter).forEach(([key, value]) => {
      query = query.eq(key, value);
    });

    return await query;
  }

  async delete(table: string, filter: Record<string, any>) {
    let query = this.client.from(table).delete();
    
    Object.entries(filter).forEach(([key, value]) => {
      query = query.eq(key, value);
    });

    return await query;
  }
}