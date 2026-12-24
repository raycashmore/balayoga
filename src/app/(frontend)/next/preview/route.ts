import configPromise from '@payload-config';
import { env } from '@/env';
import { generatePreviewTargetPath } from '@/payload/utils/generatePreviewPath';
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { getPayload } from 'payload';

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url);
	const slug = searchParams.get('slug');
	const collection = searchParams.get('collection');
	const previewSecret = searchParams.get('previewSecret');

	// Validate the preview secret, rejecting a blank one even if the environment is misconfigured
	if (!previewSecret || previewSecret !== env.PREVIEW_SECRET) {
		return new Response('Invalid token', { status: 401 });
	}

	// Validate required parameters
	if (!slug || (collection !== 'pages' && collection !== 'posts')) {
		return new Response('Missing slug or invalid collection', { status: 400 });
	}

	const payload = await getPayload({ config: configPromise });

	// Fetch the document to verify it exists
	const docs = await payload.find({
		collection,
		where: {
			slug: {
				equals: slug
			}
		},
		limit: 1,
		draft: true
	});

	if (!docs.docs.length) {
		return new Response('Document not found', { status: 404 });
	}

	// Enable draft mode
	const draft = await draftMode();
	draft.enable();

	redirect(generatePreviewTargetPath({ collection, slug }));
}
