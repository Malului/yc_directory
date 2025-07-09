import { defineType, defineField } from 'sanity'

export const startup = defineType({
    name: 'playlist',
    title: 'Playlist',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            type: 'string',
            validation: (rule) => rule.required()
        }),
        defineField({
            name: 'slug',
            type: 'slug',
            options: { source: 'title'},
            validation: (rule) => rule.required()
        }),
        defineField({
            name: 'author',
            type: "array",
            of: [{ type: "reference", to: [{ type: "startup" }] }],
            validation: (rule) => rule.required()
        })
    ]
})