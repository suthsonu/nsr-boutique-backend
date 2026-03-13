const knex = require('knex')({
  client: 'pg',
  connection: 'postgresql://neondb_owner:npg_XBC3IU7eYWFh@ep-still-block-aiv7f11b-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require'
});
knex.schema.hasColumn('reviews', 'source').then(exists => {
  if (!exists) {
    console.log('Adding source column...');
    return knex.schema.table('reviews', t => t.string('source').defaultTo('manual'));
  }
  console.log('Column already exists');
}).then(() => {
  console.log('Done');
  process.exit();
}).catch(e => {
  console.log(e.message);
  process.exit();
});
