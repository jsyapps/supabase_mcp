import { SupabaseClient } from '@supabase/supabase-js';
export declare class SupabaseService {
    private client;
    constructor();
    getClient(): SupabaseClient;
    query(table: string, options?: {
        select?: string;
        filter?: Record<string, any>;
        limit?: number;
        orderBy?: {
            column: string;
            ascending?: boolean;
        };
    }): Promise<import("@supabase/supabase-js").PostgrestSingleResponse<({
        error: true;
    } & "Received a generic string")[]>>;
    insert(table: string, data: Record<string, any> | Record<string, any>[]): Promise<import("@supabase/supabase-js").PostgrestSingleResponse<null>>;
    update(table: string, data: Record<string, any>, filter: Record<string, any>): Promise<import("@supabase/supabase-js").PostgrestSingleResponse<null>>;
    delete(table: string, filter: Record<string, any>): Promise<import("@supabase/supabase-js").PostgrestSingleResponse<null>>;
}
//# sourceMappingURL=supabase.d.ts.map