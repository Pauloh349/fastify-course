const fastify = require("fastify")({ logger: true });
const PORT = 3000;

fastify.register(require("@fastify/swagger"), {
  openapi: {
    info: {
      title: "Fastify API",
      description: "A simple Fastify API",
      version: "1.0.0",
    },
  },
});

fastify.register(require("@fastify/swagger-ui"), {
  routePrefix: "/docs",
});

fastify.register(require("./routes/item"));

const start = async () => {
  try {
    await fastify.listen({ port: PORT });
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
};

start();
