const Prodi = require("../models/prodiModel");
const Mahasiswa = require("../models/mahasiswaModel");

exports.getAll = async (req, res) => {
  const data = await Prodi.find();
  res.json(data);
};

exports.getById = async (req, res) => {
  const data = await Prodi.findById(req.params.id);
  if (!data) throw { status: 404, message: "Prodi tidak ditemukan" };
  res.json(data);
};

exports.create = async (req, res) => {
  const prodi = await Prodi.create(req.body);
  res.status(201).json(prodi);
};

exports.update = async (req, res) => {
  const data = await Prodi.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!data) throw { status: 404, message: "Prodi tidak ditemukan" };
  res.json(data);
};

exports.remove = async (req, res) => {
  const dipakaiMahasiswa = await Mahasiswa.exists({ prodiId: req.params.id });
  if (dipakaiMahasiswa) {
    throw {
      status: 400,
      message: "Program studi tidak dapat dihapus karena masih digunakan oleh mahasiswa.",
    };
  }

  const data = await Prodi.findByIdAndDelete(req.params.id);
  if (!data) throw { status: 404, message: "Prodi tidak ditemukan" };
  res.status(204).send();
};