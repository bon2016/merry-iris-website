import type { Core } from '@strapi/strapi';
import { run } from './seeds';
import { Event } from '@strapi/database/dist/lifecycles';
import lifecycle from './extensions/users-permissions/content-types/user/lifecycles';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    strapi.db.lifecycles.subscribe({
      models: ['plugin::users-permissions.user'],
      async beforeDelete(event) {
        await lifecycle.syncDeleteUserToPerson(event as Event)
      },
      async afterCreate(event) {
        await lifecycle.syncCreateUserToPerson(event as Event)
      },
    })
    if (process.env.SEED !== 'true') return;

    await run(strapi);

  },
};
