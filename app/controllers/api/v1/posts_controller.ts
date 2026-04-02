import Post from '#models/post'
import User from '#models/user'
import PostTransformer from '#transformers/post_transformer'
import { postValidator } from '#validators/post'
import type { HttpContext } from '@adonisjs/core/http'
import { ApiResponse, ApiSchema } from '@foadonis/openapi/decorators'
import { DateTime } from 'luxon'

export default class PostsController {
  @ApiResponse({ type: PostTransformer.schema([Post], true) })
  async index({ serialize, request }: HttpContext) {
    const page = request.input('page', 1)
    const limit = request.input('limit', 10)

    const posts = await Post.query().preload('author').paginate(page, limit)

    const data = posts.all()
    const metadata = posts.getMeta()

    return serialize(PostTransformer.paginate(data, metadata))
  }

  @ApiResponse({ type: PostTransformer.schema(Post) })
  @ApiSchema(postValidator)
  async create({ request, serialize }: HttpContext) {
    const data = await request.validateUsing(postValidator)

    const user = await User.firstOrCreate(
      { email: 'user@example.com' },
      {
        fullName: 'John Doe',
        email: 'user@example.com',
        password: '12345678',
      }
    )

    const post = await user.related('posts').create({
      title: data.title,
      content: data.content,
      isPublished: data.isPublished,
      publishedAt: data.isPublished ? DateTime.now() : null,
    })

    return serialize(PostTransformer.transform(post))
  }
}
