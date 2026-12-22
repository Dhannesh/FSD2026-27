# MongoDB

https://www.mongodb.com/

MongoDB is a NoSQL, document-oriented database.

Unlike relational databases such as MySQL, which store data in tables and rows, MongoDB stores data in collections and documents.

| MySql    | MongoDB    |
| -------- | ---------- |
| Database | Database   |
| Table    | Collection |
| Row      | Document   |
| Column   | Field      |
| Primary  | Key \_id   |

## MongoDB Atlas

MongoDB Atlas is a cloud-based Database-as-a-Service (DBaaS) platform that allows developers to create, manage, and access MongoDB databases without installing and maintaining a database server locally.

It is useful when developing applications using React, Node.js, Express.js, and MongoDB.

#### MongoDB Atlas provides a cloud environment where you can:

1. Create a MongoDB database.
2. Create and manage collections.
3. Insert, update, delete, and retrieve documents.
4. Connect applications using a connection string.
5. Monitor database performance.
6. Configure database security and backups.

## MongoDB Documents

MongoDB stores records in BSON format (Binary JSON). Documents look similar to JSON objects.

```
{
  "_id": "ObjectId('...')",
  "rollNo": 101,
  "name": "Rahul Sharma",
  "email": "rahul@gmail.com",
  "department": "CSE",
  "semester": 5,
  "skills": ["Java", "React", "MongoDB"],
  "address": {
    "city": "Ghaziabad",
    "state": "Uttar Pradesh"
  }
}
```

#### Important concepts:

- Database: Container for collections.
- Collection: Group of related documents, similar to a table.
- Document: Individual record.
- Field: Attribute of a document.
- \_id: Unique identifier automatically generated for each document if not provided.
- BSON: Binary representation of JSON-like documents.

### Creating a MongoDB Atlas account and cluster

Let's create a database for a Student Management System.

#### Step 1 — Open MongoDB Atlas

1. Visit MongoDB Atlas Registration.
2. Sign up using your Google account or email.
3. Create an organization and project.
4. Select Build a Database.

#### Select the following configuration:

| Setting      | Selection                |
| ------------ | ------------------------ |
| Deployment   | Free (M0)                |
| Provider     | AWS                      |
| Region       | Nearest available region |
| Cluster name | StudentCluster           |

Click Create Deployment.

The free M0 cluster is suitable for learning and small practice projects.

### You need two configurations:

#### A. Create a database user

- Username: studentAdmin
- Password: Create a strong password.
- Role: Read and write access to databases.

#### B. Configure network access

- Open Network Access / IP Access List.
- Click Add IP Address.
- Select Add My Current IP Address.

#### allow access from all IP addresses (0.0.0.0/0) for learning purpose.

### Creating a database and collection

Once the cluster is ready:

1. Open your cluster.
2. Click Browse Collections.
3. Click Add My Own Data.
4. Enter:

| Field           | Value     |
| --------------- | --------- |
| Database name   | collegeDB |
| Collection name | students  |

## CRUD operations in MongoDB

#### A. Insert a document

```
db.students.insertOne({
    rollNo: 101,
    name: "Rahul",
    branch: "CSE",
    semester: 5,
    email: "rahul@gmail.com",
    createdAt: new Date()
});
```

#### B. Insert multiple documents

```
db.students.insertMany([
    {
        rollNo: 102,
        name: "Amit",
        branch: "CSE",
        semester: 5,
        createdAt: new Date()
    },
    {
        rollNo: 103,
        name: "Priya",
        branch: "IT",
        semester: 6,
        createdAt: new Date()
    }
]);
```

#### C. Retrieve all students

```
db.students.find();
```

#### D. Retrieve a particular student

```
db.students.findOne({
    rollNo: 101
});
```

#### E. Update a student

```
db.students.updateOne(
    { rollNo: 101 },
    { $set: { semester: 6 } }
);
```

#### F. Delete a student

```
db.students.deleteOne({
    rollNo: 101
});
```

These commands are MongoDB Shell syntax and can be practiced in mongosh or the Atlas embedded shell where available.

#### Important MongoDB operators

| Operator | Purpose               | Example                             |
| -------- | --------------------- | ----------------------------------- |
| $eq      | Equal                 | {age: {$eq: 20}}                    |
| $gt      | Greater than          | {age: {$gt: 18}}                    |
| $gte     | Greater than or equal | {age: {$gte: 18}}                   |
| $lt      | Less than             | {age: {$lt: 25}}                    |
| $in      | Match values in array | "{branch: {$in: [""CSE"",""IT""]}}" |
| $set     | Update field          | {$set: {semester: 6}}               |
| $inc     | Increment value       | {$inc: {semester: 1}}               |

#### Remember these four points:

1. Organization manages projects.
2. Project organizes database resources.
3. Cluster hosts databases.
4. Database contains collections, and collections contain documents.
