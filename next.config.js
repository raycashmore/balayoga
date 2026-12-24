import { withPayload } from '@payloadcms/next/withPayload';
import { withSentryConfig } from '@sentry/nextjs/config';

/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
await import('./src/env.js');

/** @type {import("next").NextConfig} */
const config = {
	agentRules: false,
	experimental: {
		agentUpgrade: false
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'bala-yoga.b-cdn.net'
			}
		]
	},
	async headers() {
		return [
			{
				source: '/:path*',
				headers: [
					// Same-origin framing stays allowed for the admin live preview
					{ key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
					{ key: 'X-Frame-Options', value: 'SAMEORIGIN' },
					{ key: 'X-Content-Type-Options', value: 'nosniff' },
					{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
				]
			}
		];
	},
	async redirects() {
		return [
			{
				source: '/register-interest',
				destination: '/yoga',
				permanent: true
			},
			{
				source: '/about',
				destination: '/#about',
				permanent: true
			},
			{
				source: '/adults-yoga',
				destination: '/yoga',
				permanent: true
			},
			{
				source: '/kids-yoga',
				destination: '/yoga',
				permanent: true
			}
		];
	}
};

const payloadConfig = withPayload(config);

export default withSentryConfig(payloadConfig, {
	authToken: process.env.SENTRY_AUTH_TOKEN,
	org: process.env.SENTRY_ORG,
	project: process.env.SENTRY_PROJECT,
	silent: true,
	widenClientFileUpload: true,
	sourcemaps: {
		disable: false,
		deleteSourcemapsAfterUpload: true
	}
});
