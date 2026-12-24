import { Pages } from '@/payload/collections/Pages';
import { Posts } from '@/payload/collections/Posts';
import { Footer } from '@/payload/globals/footer/config';
import { Nav } from '@/payload/globals/nav/config';
import { plugins } from '@/payload/plugins';
import { trustedOrigins } from '@/payload/utils/trustedOrigins';
import { userPurchases, videos, yogaLessons } from '@/server/db/schema';
import { vercelPostgresAdapter } from '@payloadcms/db-vercel-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { Media } from './payload/collections/Media';

import { Users } from './payload/collections/Users';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
	admin: {
		user: Users.slug,
		importMap: {
			baseDir: path.resolve(dirname)
		},
		components: {
			graphics: {
				Logo: {
					path: 'src/app/_components/logo-black'
				}
			}
		}
	},
	collections: [Users, Media, Pages, Posts],
	globals: [Nav, Footer],
	editor: lexicalEditor({
		features: ({ defaultFeatures }) => defaultFeatures
	}),
	secret: process.env.PAYLOAD_SECRET ?? '',
	// An empty list accepts any origin, which keeps local development working on any port
	csrf: process.env.VERCEL_ENV ? trustedOrigins : [],
	typescript: {
		outputFile: path.resolve(dirname, 'payload-types.ts')
	},
	db: vercelPostgresAdapter({
		pool: {
			connectionString: process.env.DATABASE_URL ?? ''
		},
		beforeSchemaInit: [
			({ schema }) => {
				return {
					...schema,
					tables: {
						...schema.tables,
						yogaLessons,
						userPurchases,
						videos
					}
				};
			}
		],
		migrationDir: './migrations'
	}),
	sharp,
	plugins: [...plugins]
});
