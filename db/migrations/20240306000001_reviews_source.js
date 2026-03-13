exports.up = function (knex) {
    return knex.schema.table('reviews', table => {
        table.string('source').defaultTo('manual');
    });
};

exports.down = function (knex) {
    return knex.schema.table('reviews', table => {
        table.dropColumn('source');
    });
};
