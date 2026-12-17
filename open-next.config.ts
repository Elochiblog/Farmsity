import { defineCloudflareConfig } from '@opennextjs/cloudflare';

// Every page is rendered per request (no ISR), so no incremental cache is needed yet.
// Add an R2 cache here if pages start using `revalidate`.
export default defineCloudflareConfig();
