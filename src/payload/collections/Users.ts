import type { CollectionConfig } from 'payload';

export const Users: CollectionConfig = {
	slug: 'users',
	admin: {
		defaultColumns: ['name', 'email'],
		useAsTitle: 'name'
	},
	auth: {
		cookies: {
			sameSite: 'Lax',
			secure: Boolean(process.env.VERCEL_ENV) // local development runs over http
		}
	},
	fields: [
		{
			name: 'name',
			type: 'text'
		},
		{
			name: 'thumbnail',
			type: 'text'
		}
	]
};
