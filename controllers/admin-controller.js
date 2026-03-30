
const User = require("../models/user-model");
const Contact = require("../models/contact-model");


//admin panel
//getAllUsers
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, { password: 0 });
        // const users = await User.find();

        console.log(users);

        if (!users || users.length === 0) {
            return res.status(404).json({ message: "No Users Found" });
        }
        return res.status(200).json(users);
    } catch (error) {
        next(error);

    }

}

//getAllContacts

const getAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();
        console.log(contacts);

        if (!contacts || contacts.length === 0) {
            return res.status(404).json({ message: "No Contacts Found" });
        }
        return res.status(200).json(contacts);
    } catch (error) {
        next(error);
    }

}


//delete signle  user data

const getUserById = async(req, res)=>{
    try {
        const id = req.params.id;
    const data =  await User.findOne({_id: id}, {password: 0});
        return res.status(200).json(data)
    } catch (error) {
        next(error);
    }

}



// user delete login

const deleteUserById = async(req, res)=>{
    try {
        const id = req.params.id;
        await User.deleteOne({_id: id});
        return res.status(200).json({message: "User Delete Successfully"})
    } catch (error) {
        next(error);
    }

}




//user update logic
const updateUserById = async(req, res)=>{
    try {
        const id = req.params.id;
        const updatedUserData = req.body;

        const updatedData = await User.updateOne({_id: id}, {
            $set: updatedUserData,
        })
        return res.status(200).json(updatedData);
    } catch (error) {
        next(error)
    }

}


//contacts  delete  logic

const deleteContactById = async(req, res)=>{
    try {
        const id = req.params.id;
        await Contact.deleteOne({_id: id});
        return res.status(200).json({message: "Contact Delete Successfully"})
    } catch (error) {
        next(error);
    }

}

module.exports = { getAllUsers, getAllContacts, deleteUserById, getUserById, updateUserById, deleteContactById};