// Mini Project - Pertemuan 13-14: Controller Mahasiswa

const Mahasiswa = require("../models/mahasiswaModel");

const MAX_LIMIT = 100;

exports.getAll = async (req, res) => {
  const filter = {};
  if (req.query.prodiId) {
    filter.prodiId = req.query.prodiId;
  }

  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 10, MAX_LIMIT);
  const sortField = req.query.sort || "createdAt";
  const projection = req.query.fields ? req.query.fields.split(",").join(" ") : "";

  const data = await Mahasiswa.find(filter)
    .populate("prodiId")
    .select(projection)
    .sort({ [sortField]: 1 })
    .skip((page - 1) * limit)
    .limit(limit);

  const total = await Mahasiswa.countDocuments(filter);

  res.json({ data, page, limit, total });
};

exports.getById = async (req, res) => {
  const data = await Mahasiswa.findById(req.params.id).populate("prodiId");
  if (!data) throw { status: 404, message: "Tidak ditemukan" };
  res.json(data);
};

exports.create = async (req, res) => {
  const payload = {
    ...req.body,
    prodiId: req.body.prodiId || null,
  };
  const mahasiswa = await Mahasiswa.create(payload);
  await mahasiswa.populate("prodiId");
  res.status(201).json(mahasiswa);
};

exports.update = async (req, res) => {
  const payload = {
    ...req.body,
    prodiId: req.body.prodiId || null,
  };
  const data = await Mahasiswa.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  }).populate("prodiId");

  if (!data) throw { status: 404, message: "Tidak ditemukan" };
  res.json(data);
};

exports.remove = async (req, res) => {
  const data = await Mahasiswa.findByIdAndDelete(req.params.id);
  if (!data) throw { status: 404, message: "Tidak ditemukan" };
  res.status(204).send();
};