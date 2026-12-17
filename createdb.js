const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

// tao model
const user = mongoose.model('user', userSchema);

const createUsers = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/quandb');
    const created = await user.create([
      { name: 'le', age: 41 },
      { name: 'the', age: 22 },
    ]);
    console.log('Created users:', created);
  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
};

createUsers();
