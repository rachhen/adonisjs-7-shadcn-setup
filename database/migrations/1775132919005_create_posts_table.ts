import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'posts'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('title').notNullable()
      table.text('content').notNullable()
      table.integer('author_id').unsigned().references('id').inTable('users').onDelete('CASCADE')
      table.boolean('is_published').defaultTo(false)
      table.timestamp('published_at').nullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')

      table.index(['author_id', 'is_published'])
      table.index('published_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
