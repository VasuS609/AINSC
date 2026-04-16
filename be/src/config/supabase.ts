import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedClient: SupabaseClient | null = null;

function getRequiredEnv(name: 'SUPABASE_URL' | 'SUPABASE_SERVICE_ROLE_KEY'): string {
	const value = process.env[name];
	if (!value) {
		throw new Error(`Missing required environment variable: ${name}`);
	}
	return value;
}

export function getSupabaseAdminClient(): SupabaseClient {
	if (cachedClient) {
		return cachedClient;
	}

	const url = getRequiredEnv('SUPABASE_URL');
	const serviceRoleKey = getRequiredEnv('SUPABASE_SERVICE_ROLE_KEY');

	cachedClient = createClient(url, serviceRoleKey, {
		auth: {
			autoRefreshToken: false,
			persistSession: false,
		},
	});

	return cachedClient;
}
