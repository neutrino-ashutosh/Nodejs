const {MongoClient}  = require("mongodb");

const url = 
"mongodb+srv://neutrinoashutosh:rqgxMlP26uufxDM1@learnnode.co6xafd.mongodb.net/" ;

const client = new MongoClient(url);

const dbName = 'HelloWorld';

async function main(){
  await client.connect();
  console.log('connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection("User");

  const data = {
    firstName : "aakansha",
    lastName : "singh",
    city : "Delhi",
    country : "india",
    phoneNumber : "8799708794"
  } ;

  const insertResult = await collection.insertMany([data]);
  console.log("inserted document => ", insertResult);

  const findResult = await collection.find({}).toArray();
  console.log("found documents => " , findResult);

  const countResult = await collection.countDocuments({});
  console.log("count of documents =>", countResult);



  return "done." ;

}

main()
.then(console.log)
.catch(console.error)
.finally(() => client.close());

// create a database
// install a mongodb package
// crete connection from code
// Documents CRUD = create read update delete