import fastify from "fastify";
import cors from "@fastify/cors"

const server = fastify({ logger: true })

server.register(cors, {
  origin: "*",
  methods: ["GET", "POST"]
})
const teams = [
  { id: 1, name: "Maclaren", base: "Woking, Unided Kingdom" },
  { id: 2, name: "Maclaren", base: "Brackley, Unided Kingdom" },
  { id: 3, name: "Fuscao-Preto", base: "Quebrada, Brasil" },
]
const drivers = [
  { id: 1, name: "Mika Häkkinen", team: "Mclaren" },
  { id: 2, name: "Airton Senna", team: "Ferrari" },
  { id: 3, name: "Nigel Mansell", team: "Ferrari" }
]
server.get("/teams", async (request, response) => {
  response.type("application/json").code(200)
  return { teams }
})

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200)
  return { drivers }
})
interface DriverParams {
  id: string
}

server.get<{ Params: DriverParams }>("/drivers/:id", async (request, response) => {
  const id = parseInt(request.params.id)
  console.log(id)
  const driver = drivers.find((d) => d.id === id);
  if (!driver) {
    response.type("application/json").code(404);
    return { message: "Driver Not Found" }
  } else {
    response.type("application/json").code(200);

    return { driver }
  }
})


server.listen({ port: 3333 }, () => {
  console.log("Server init.");
})