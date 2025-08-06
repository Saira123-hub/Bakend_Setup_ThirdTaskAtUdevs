const {Sequelize} = require('sequelize'); 
require ('dotenv').config(); 

const sequelize = new Sequelize( // create Sequelize object with database
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,

{
    host:process.env.DB_HOST,
    dialect:'postgres',
    port: process.env.DB_PORT,
    logging:false,
}
)


const connectToDatabase = async () =>{
    try {
        await sequelize.authenticate();
        console.log("Database Connected Successfully")
    }
    catch(error){
        console.error("Database Connection Failed",error)
    }
};

connectToDatabase();

module.exports = sequelize;