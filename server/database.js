const bcryptjs = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const dbFile = path.join(__dirname, 'data.json');

// Initialize database file if it doesn't exist
if (!fs.existsSync(dbFile)) {
  fs.writeFileSync(dbFile, JSON.stringify({ users: [] }, null, 2));
}

const getUsers = () => {
  const data = fs.readFileSync(dbFile, 'utf8');
  return JSON.parse(data).users || [];
};

const saveUsers = (users) => {
  fs.writeFileSync(dbFile, JSON.stringify({ users }, null, 2));
};

class User {
  static async findOne(query) {
    const users = getUsers();
    return users.find(u => {
      if (query.email) return u.email === query.email;
      if (query._id) return u._id === query._id;
      return false;
    }) || null;
  }

  static async create(userData) {
    const users = getUsers();
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(userData.password, salt);
    
    const newUser = {
      _id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      address: userData.address,
      password: hashedPassword,
      createdAt: new Date()
    };
    
    users.push(newUser);
    saveUsers(users);
    return newUser;
  }

  static async comparePassword(enteredPassword, storedPassword) {
    return await bcryptjs.compare(enteredPassword, storedPassword);
  }
}

module.exports = User;
