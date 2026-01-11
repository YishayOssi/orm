import { Sequelize } from "sequelize";
import { createConnection } from "mysql2/promise";


await syncDB();

export const sequelize = new Sequelize("first_db", "root", "rootpass123",{
    dialect: "mysql",
    host: "localhost",
    logging: false
})

 sequelize.sync()

 sequelize.authenticate().then(()=> {
    console.log("Connect to db...");
    
 }).catch(err=>{
    console.log("ERR connect to db!");
 })

 async function syncDB() {
    const connection = await createConnection({
        host: "localhost",
        user: "root",
        password: "rootpass123"
    })
    const [data] = await connection.query(`CREATE DATABASE IF NOT EXISTS first_db;`)
    console.log(`Database ${"first_db"} created `);
    
 }
