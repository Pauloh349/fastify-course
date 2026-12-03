const { getItems, getItem } = require("../controllers/items");

function itemRoutes(fastify, options, done) {
  //Item schema

  const itemSchema = {
    type: "object",
    properties: {
      id: { type: "integer" },
      name: { type: "string" },
    },
  };

  //Options for get all items
  const getAllItemsOpts = {
    schema: {
      response: {
        200: {
          type: "array",
          items: itemSchema,
        },
      },
    },
    handler: getItems,
  };

  const getSingleItemOpts = {
    schema: {
      response: {
        200: itemSchema,
      },
    },
    handler: getItem,
  };

  //Get all items
  fastify.get("/items", getAllItemsOpts);

  //Get a single item by id
  fastify.get("/items/:id", getSingleItemOpts);

  done();
}

module.exports = itemRoutes;
