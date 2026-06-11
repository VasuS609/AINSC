import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env } from './env.js';

let cachedClient: SupabaseClient | null = null;

export function getSupabaseAdminClient(): SupabaseClient {
	if (cachedClient) {
		return cachedClient;
	}

	const url = env.supabaseUrl;
	const serviceRoleKey = env.supabaseServiceRoleKey;

	cachedClient = createClient(url, serviceRoleKey, {
		auth: {
			autoRefreshToken: false,
			persistSession: false,
		},
	});

	return cachedClient;
}
