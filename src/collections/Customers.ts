import type { CollectionConfig } from 'payload'

export const Customers: CollectionConfig = {
  slug: 'Customers',
  admin: {
    useAsTitle: 'email',
  },
  access: {
    create: () => true,
  },
  auth: true,
  fields: [],
}
