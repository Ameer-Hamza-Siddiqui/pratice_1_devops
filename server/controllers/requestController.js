import Request from '../models/Request.js';

export const createRequest = async (req, res) => {
  const request = await Request.create({ sender: req.user._id, skill: req.body.skill, message: req.body.message });
  res.status(201).json(request);
};

export const getRequests = async (req, res) => {
  const requests = await Request.find({ sender: req.user._id }).populate('skill').sort({ createdAt: -1 });
  res.json(requests);
};

export const updateRequest = async (req, res) => {
  const request = await Request.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(request);
};
