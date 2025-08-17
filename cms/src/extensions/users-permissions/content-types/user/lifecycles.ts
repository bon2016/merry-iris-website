import { Event } from "@strapi/database/dist/lifecycles/types";

export default {
  async syncCreateUserToPerson(event: Event) {
    const { result } = event;
    await strapi.documents('api::person.person').create({
      data: {
        name: result.username,
        slug: result.username.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        user: result.documentId,
      },
    })
  },
  async syncDeleteUserToPerson(event: Event) {
    const { params } = event;
    const persons = await strapi.documents('api::person.person').findMany({
      filters: {
        user: {
          id: {
            $eq: params.where.id,
          },
        },
      },
    });
    for (const person of persons) {
      await strapi.documents('api::person.person').delete({
        documentId: person.documentId,
      })
    }
  },
}
