# GraphQL

GraphQL is a query language that provides more flexibility and control over data fetching compared to traditional REST APIs, allowing developers to request only the data they need and avoid over-fetching or under-fetching issues.

- GraphQL is a Query Language
- Alternative to using a REST API

It was developed by Facebook (now Meta) and open-sourced in 2015.

## Rest API Problems

- <b>Over fetching </b>: Getting back more data than we need
  frontend only wants title of each todos, it returns all details of each todo, this is wastage of network bandwidth.
  each user need their todos in own style, but server everytime sends completed todos

  https://jsonplaceholder.typicode.com/todos/

- <b>Under fetching</b>: Getting back less data than we need
  https://jsonplaceholder.typicode.com/todos/
  now developer wants to show name of user in each todos instead of their id, for this we have to make two request one for todos and another for user name of each user id
  https://jsonplaceholder.typicode.com/todos/
  https://jsonplaceholder.typicode.com/users/1

In REST, different endpoints are commonly used for different resources and operations.

In GraphQL, you generally use a single endpoint:

```
http://localhost:4000/
```

## Three important GraphQL operations

### 1. Query : Read data

```
query {
  students {
    name
    email
  }
}
```

### 2. Mutation : insert, update or delete data

```
mutation {
  addStudent(
    name: "Rahul"
    email: "rahul@gmail.com"
    rollNumber: "CS101"
  ) {
    id
    name
  }
}
```

### 3. Subscription : receive real-time updates

```
subscription {
  studentAdded {
    id
    name
  }
}
```

Subscriptions are useful for applications such as live notifications, chat applications and real-time dashboards. They commonly use WebSocket-based transports.

## Important GraphQL concepts

### A. Schema

A schema defines what data is available and what operations clients can perform.

```
type Student {
  id: ID!
  name: String!
  email: String!
  rollNumber: String!
}
```

### B. Types

GraphQL has built-in scalar types:

- Int
- Float
- String
- Boolean
- ID

### C. Resolvers

Resolvers are JavaScript functions responsible for providing the data requested by a GraphQL query.

```
const resolvers = {
  Query: {
    students: () => students,
  },
};
```

Here, students is the resolver function that returns the student records.

### D. Non-null operator (!)

```
name: String!
```

The exclamation mark means the field cannot be null.

## Build GraphQL Server

`npm install @apollo/server graphql`

### app.js

```
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

let students = [
  {
    id: "1",
    name: "Rahul",
    email: "rahul@gmail.com",
    rollNumber: "CS101",
  },
  {
    id: "2",
    name: "Priya",
    email: "priya@gmail.com",
    rollNumber: "CS102",
  },
];
const typeDefs = `#graphql

  type Student {
    id: ID!
    name: String!
    email: String!
    rollNumber: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(
      name: String!
      email: String!
      rollNumber: String!
    ): Student!
  }
`;
const resolvers = {
  Query: {
    students: () => students,

    student: (_, args) => {
      return students.find((student) => student.id === args.id);
    },
  },

  Mutation: {
    addStudent: (_, args) => {
      const newStudent = {
        id: String(students.length + 1),
        name: args.name,
        email: args.email,
        rollNumber: args.rollNumber,
      };

      students.push(newStudent);

      return newStudent;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: {
    port: 4000,
  },
});

console.log(`GraphQL Server ready at ${url}`);

```

### Let's understand the schema:

- Student defines the structure of a student.
- Query defines the read operations.
- students returns a list of students.
- student(id: ID!) returns one student.
- Mutation defines operations that modify data.
- addStudent adds a student.

The notation \[Student!]! means the list itself cannot be null, and its elements cannot be null.

### run the server

`npm run dev` install nodemon

Open the URL in your browser to access Apollo Sandbox and test your queries.

### Execute your first Query

```
query {
  students {
    id
    name
    email
  }
}
```

### Execute a Mutation

```
mutation {
  addStudent(
    name: "Amit"
    email: "amit@gmail.com"
    rollNumber: "CS103"
  ) {
    id
    name
    email
  }
}
```

### GraphQL Variables

```
query GetStudent($studentId: ID!) {
  student(id: $studentId) {
    id
    name
    email
  }
}
```

In the Variables panel of Apollo Sandbox, enter:

```
{
  "studentId": "1"
}
```

This is useful when the values come dynamically from React forms or URL parameters.
