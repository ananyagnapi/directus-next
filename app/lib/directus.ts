import { createDirectus, rest } from '@directus/sdk';

export const directus = createDirectus('https://directus.gnapitech.org')
  .with(rest());
