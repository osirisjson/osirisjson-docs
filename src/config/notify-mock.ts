// Answers the form on the homepage while you run `npm run dev`. Nothing is stored or sent.
// To see the error messages, use duplicate@example.com or error@example.com.
import type { AstroIntegration } from 'astro';

const maxBody = 10_000;

function answer(body: string): [status: number, result: { success: true } | { error: string }] {
	let data;
	try {
		data = JSON.parse(body);
	} catch {
		return [400, { error: 'Invalid request body.' }];
	}
	if (!data?.firstName || !data.lastName || !data.email || data.privacyAccepted !== true)
		return [400, { error: 'Please fill in all fields and accept the privacy policy.' }];
	if (data.email === 'duplicate@example.com')
		return [409, { error: 'This email is already registered.' }];
	if (data.email === 'error@example.com')
		return [500, { error: 'Something went wrong. Please try again later.' }];
	return [200, { success: true }];
}

export const notifyMock: AstroIntegration = {
	name: 'osirisjson-notify-mock',
	hooks: {
		'astro:server:setup': ({ server }) => {
			server.middlewares.use('/api/notify', (request, response) => {
				let body = '';
				request.on('data', (chunk) => {
					if (body.length < maxBody) body += chunk;
				});
				request.on('end', () => {
					const [status, result] = answer(body);
					response.writeHead(status, { 'Content-Type': 'application/json' });
					response.end(JSON.stringify(result));
				});
			});
		},
	},
};
