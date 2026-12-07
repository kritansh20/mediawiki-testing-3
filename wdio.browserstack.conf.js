import { config as baseConfig } from './wdio.conf.js';

const base = baseConfig.capabilities[ 0 ];

export const config = {
	...baseConfig,
	user: process.env.BROWSERSTACK_USERNAME,
	key: process.env.BROWSERSTACK_ACCESS_KEY,
	hostname: 'hub.browserstack.com',
	services: [
		[ 'browserstack', {
			browserstackLocal: true,
			opts: {
				localIdentifier: 'mediawiki-testing-3'
			},
			testObservability: true,
			testObservabilityOptions: {
				projectName: 'mediawiki-testing-3',
				buildName: 'mediawiki-testing-3'
			}
		} ]
	],
	maxInstances: 1,
	capabilities: [ {
		'mw:user': base[ 'mw:user' ],
		'mw:pwd': base[ 'mw:pwd' ],
		'mw:screenshotPath': base[ 'mw:screenshotPath' ],
		'mw:width': base[ 'mw:width' ],
		'mw:height': base[ 'mw:height' ],
		browserName: 'chrome',
		'wdio:enforceWebDriverClassic': true,
		'bstack:options': {
			os: 'Windows',
			osVersion: '11',
			browserVersion: 'latest',
			projectName: 'mediawiki-testing-3',
			buildName: 'mediawiki-testing-3',
			local: true,
			localIdentifier: 'mediawiki-testing-3'
		}
	} ]
};
