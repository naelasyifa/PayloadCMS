import { CollectionConfig } from 'payload'

export const Participation: CollectionConfig = {
  slug: 'participation',
  fields: [
    {
      name: 'customer',
      label: 'Customer',
      type: 'relationship',
      relationTo: 'Customers' as any,
      required: true,
    },
    {
      name: 'course',
      label: 'Course',
      type: 'relationship',
      relationTo: 'Courses' as any,
      required: true,
    },
    {
      name: 'progress',
      label: 'Progress',
      type: 'number',
    },
  ],
}
