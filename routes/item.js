const {
  getItems,
  getItem,
  addItem,
  deleteItem,
  updateItem
} = require("../controllers/items");

function itemRoutes(fastify, options, done) {
  //Item schema

  const itemSchema = {
    type: "object",
    properties: {
      id: { type: "string" },
      name: { type: "string" },
    },
  };

  //Options for get all items
  const getAllItemsOpts = {
    schema: {
      response: {
        201: {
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

  const postItemOpts = {
    schema: {
      body: {
        required: ["name"],
        properties: {
          name: { type: "string" },
        },
      },
      response: {
        201: itemSchema,
      },
    },
    handler: addItem,
  };

  const deleteItemOpts = {
    schema: {
      response: {
        200: {
          type: "object",
          properties: {
            message: { type: "string" },
          },
        },
      },
    },
    handler: deleteItem,
  };

  const updateItemOpts = {
    schema: {
      response: {
        200: itemSchema,
      },
    },
    handler: updateItem,
  };

  //Get all items
  fastify.get("/items", getAllItemsOpts);

  //Get a single item by id
  fastify.get("/items/:id", getSingleItemOpts);

  //Add item
  fastify.post("/items", postItemOpts);

  //Delete item
  fastify.delete("/items/:id", deleteItemOpts);

  //Update item
  fastify.put("/items/:id", updateItemOpts);

  done();
}

module.exports = itemRoutes;
