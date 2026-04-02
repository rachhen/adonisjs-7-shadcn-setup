import vine from '@vinejs/vine'

export const postValidator = vine.create({
  title: vine.string().maxLength(255),
  content: vine.string(),
  isPublished: vine.boolean({ strict: true }).optional(),
})
