import { GlobalConfig } from 'payload'

export const Banner: GlobalConfig = {
  slug: 'test',
  label: 'Test',
  fields: [
    {
      name: 'banners',
      type: 'array',
      label: 'Banner',
      fields: [
        {
          name: 'title',
          label: 'Title',
          type: 'text',
        },
      ],
      localized: true,
    },
  ],
}
