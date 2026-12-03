const items = require("../items");

const getItems = (request, reply) => {
  reply.send(items);
};

const getItem = (request, reply) => {
  const { id } = request.params;
  const item = items.find((item) => item.id === parseInt(id));
  reply.send(item);
};

module.exports = {
  getItems,
  getItem,
};
