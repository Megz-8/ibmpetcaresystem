const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/petDB").then(async () => {
  const Pet = mongoose.model("Pet", new mongoose.Schema({}, { strict: false }));

  // remove pets with no name
  const result = await Pet.deleteMany({ name: { $exists: false } });
  console.log(`Removed ${result.deletedCount} nameless pets`);

  const all = await Pet.find({});
  console.log("Final pets:", all.map(p => ({ id: p._id, name: p.name, type: p.type })));
  mongoose.disconnect();
}).catch(e => console.log("Error:", e.message));
