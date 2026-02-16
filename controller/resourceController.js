const userModel = require('../model/resourceModel');

exports.createUser = async (req,res)=>{
    const {firstname, lastname, email, password} = req.body;
    const result = await userModel.create({firstname, lastname, email, password});
    res.status(201).json(result);
}

exports.getAllUsers = async (req,res)=>{
    const result = await userModel.find();
    res.status(200).json(result);
}

exports.getUserById = async (req,res)=>{
    const result = await userModel.findById(req.params.id);
    res.status(200).json(result)
}

exports.updateUser = async (req,res)=>{
    const {firstname, lastname, email, password} = req.body;
    const result = await userModel.findByIdAndUpdate(req.params.id, {firstname, lastname, email, password});
    res.status(201).json(result);
}

exports.deleteUser = async (req,res)=>{
    const result = await userModel.findByIdAndDelete(req.params.id);
    res.status(200).json(result);
}