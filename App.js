// const express = require('express');

// const app = express();
// const sequelize = require('./config/db');
// // const e = require('cors');

// app.use(express.json());

// app.get('/',(req,res) => {res.send('API is working');}); // get request for root path 

// const startServer = async () =>{
//     try{
        
//         await sequelize.authenticate();
//         console.log("Database connected successfully")
//         const PORT = 3000;
//         app.listen(PORT,()=>{
//             console.log(`server is running on port ${PORT}`);

//         });
//     }
//     catch (error){
//         console.error("cannot connect Database",error)
//     }
   
// };

// startServer();


const express = require('express');
const app = express();
const sequelize = require('./config/db');
const userRoutes = require('./routes/userRoutes');
// const db = require('./models');


// db.sequelize.sync({ force: true }) // WARNING: this deletes existing tables and recreates
//   .then(() => {
//     console.log('Database synced');
//   })
//   .catch((err) => {
//     console.error('Error syncing database:', err);
//   });
// Middleware
app.use(express.json());

// Test Route
app.get('/', (req, res) => {
  res.send('API is working');
});

// Use routes
app.use('/api', userRoutes);

// Start Server After Database Connection
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');

    const PORT = 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Cannot connect to the database:', error);
  }
};

startServer();
