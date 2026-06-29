import Skill from '../models/Skill.js';

export const getSkills = async (req, res) => {
  const skills = await Skill.find().populate('owner', 'name email').sort({ createdAt: -1 });
  res.json(skills);
};

export const createSkill = async (req, res) => {
  const skill = await Skill.create({ ...req.body, owner: req.user._id });
  res.status(201).json(skill);
};

export const deleteSkill = async (req, res) => {
  const skill = await Skill.findById(req.params.id);
  if (!skill) return res.status(404).json({ message: 'Skill not found' });
  if (skill.owner.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not allowed' });
  await skill.deleteOne();
  res.json({ message: 'Skill deleted' });
};
