const mongoose = require("mongoose");

const prodiSchema = new mongoose.Schema({
  nama: {
    type: String,
    required: [true, "Nama prodi wajib diisi"],
    trim: true,
  },
  jenjang: {
    type: String,
    enum: {
      values: ["D3", "S1", "S2"],
      message: "Jenjang harus D3, S1, atau S2",
    },
    default: "S1",
  },
});

module.exports = mongoose.model("Prodi", prodiSchema);