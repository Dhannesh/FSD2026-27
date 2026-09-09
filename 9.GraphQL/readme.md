# GraphQL

GraphQL is a query language that provides more flexibility and control over data fetching compared to traditional REST APIs, allowing developers to request only the data they need and avoid over-fetching or under-fetching issues.

- GraphQL is a Query Language
- Alternative to using a REST API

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

## Solution

GraphQL -> client specify data

```
todos{
title, id
}
```

GraphQL makes nested query

```
todos{
title,
user{
    name
    }
}
```

https://www.apollographql.com/
npm i express, nodemon
npm install @apollo/server graphql
npm i cors
npm i @as-integrations/express5

## Defining simple types

```
type Person {
  name:String!
  age: Int!
  posts: [Post!]!
}

type Post {
  title: String!
  author: Person!
}

```

## Root Types

### 1. type Query

```
type Query {
  allPersons (last:Int): [Person!]!
  allPosts(last:Int) : [Post!]!
}
```

### 2. type Mutation -> Creating, updating and deleting

```
type Mutation {
  createPerson(name:String!, age:String!): Person!
  updatePerson(id:ID!, name:String!, age:String!): Person!
  deletePerson(id:ID!):Person!
}
```

### 3. type Subscription

```
  type Subscription {
    newPerson: Person!
    updatedPerson: Person!
    deletedPerson: Person!
    newPost: Post!
    updatedPost: Post!
    deletedPost: Post!

  }
```

## Resolver Functions

1. GraphQL queries/mutations consist of set of fields
2. GraphQL server has one resolver function per field
3. The purpose of each resolver is to retrive the data for its corresponding field

## GraphQL Clients

1. GraphQL is greate for frontend developers as data fetching complexity can be pushed to the server side
2. client doesn't care where data is coming from
3. opportunity for new abstractions on the frontend

### Imperative data fetching

1. construct and send HTTP request (eg. with fetch/axios in javascript)
2. receive and parse server response
3. store data locally
4. display information in the UI

### Declarative data fetching

1. describe data requirement
2. display information in the UI
