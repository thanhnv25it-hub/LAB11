const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

const user = mongoose.model('user', userSchema);

const updateUser = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/quandb');
    await user.updateOne({ age: { $gte: 40 } }, { name: 'quannew' });
    const userFind = await user.findOne();
    console.log('Update user: ' + userFind);
  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
};

updateUser();
