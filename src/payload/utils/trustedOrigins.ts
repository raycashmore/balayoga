const toOrigin = (host: string | undefined) => (host ? [`https://${host}`] : []);

/** Sites allowed to send requests that carry the admin login cookie. */
export const trustedOrigins = [
	'https://www.balayoga.com.au',
	'https://balayoga.vercel.app',
	...toOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL),
	...toOrigin(process.env.VERCEL_BRANCH_URL),
	...toOrigin(process.env.VERCEL_URL)
];
