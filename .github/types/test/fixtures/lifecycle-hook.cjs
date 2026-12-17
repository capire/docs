// Must never run during source installation.
require('node:fs').writeFileSync(process.env.TYPES_TEST_MARKER, 'executed')
