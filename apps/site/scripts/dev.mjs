import { runNext } from './_utils/next.mjs'

const port = process.env.PORT ?? '3000'

runNext(['dev', '--webpack', '-p', port, ...process.argv.slice(2)])
