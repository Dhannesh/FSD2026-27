import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";

const app = express();
const typeDefs = `
  type Todo {
    id: ID!
    title: String!
    completed: Boolean
  }

  type Query {
    getTodos: [Todo]
  }

  type Mutation {
    addTodo(title: String!): Todo
  }
`;
let todos = [
  { id: "1", title: "Learn GraphQL", completed: false },
  { id: "2", title: "Build API", completed: true },
];

const resolvers = {
  Query: {
    getTodos: () => todos,
  },
  Mutation: {
    addTodo: (_, { title }) => {
      const newTodo = { id: String(todos.length + 1), title, completed: false };
      todos.push(newTodo);
      return newTodo;
    },
  },
};
const server = new ApolloServer({
 typeDefs,
 resolvers
});

const start = async () => {
  await server.start();
  app.use(express.json());
  app.use(cors());
  app.use("/graphql", expressMiddleware(server));
  app.listen(5000, () => console.log("Server started"));
};

start();
