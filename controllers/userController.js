const User = require('../models/User')


// function to get all users 

exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'find error while fetching user' });
  }
};
    // function for new user
   exports.createUser = async (req, res) => {
  const { name, email, age, password } = req.body; 
  try {
    const user = await User.create({ name, email, age, password }); 
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: 'Error while creating user', details: error.message });
  }
};

    

