const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');
const User = sequelize.define('User',{
    name : {
        type : DataTypes.STRING,
        allowNull:false,
    },
    email:{
        type: DataTypes.STRING,
        allowNull:false,
        unique:true,
    },
    age:{
        type:DataTypes.INTEGER,
        allowNull:true,
    },
    password: {
  type: DataTypes.STRING,
  allowNull: false
},

   
});
// sequelize.sync();
sequelize.sync({ force: true });

 module.exports = User;
    