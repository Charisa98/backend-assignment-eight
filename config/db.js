import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Charisa98",
  database: "imagined_idea",
});

connection.connect((error) => {
  if (error) {
    console.log("Database Connection Failed!");
  }
  console.log("Database connected succesfully");
});

export default connection.promise();
