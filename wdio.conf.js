import { config as wdioDefaults } from 'wdio-mediawiki/wdio-defaults.conf.js';

export const config = { ...wdioDefaults,
	specs: [ 'tests/specs/**/*.js' ],
	capabilities: [ {
		...wdioDefaults.capabilities[ 0 ],
		browserVersion: 'stable'
	} ],
	specFileRetries: 0,
	mochaOpts: {
		...wdioDefaults.mochaOpts,
		retries: 0
	}
};
