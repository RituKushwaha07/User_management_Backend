const User = require("../models/user-model");
const bcrypt = require("bcrypt");



//home
const home = async (req, res) => {
    try {
        res.status(200).send("Welcome to  world best mern series by thapa technical using router");
    } catch (error) {
        console.log(error);

    }
}

//register

const register = async (req, res) => {
    try {
        console.log(req.body);
        const { username, email, phone, password, isAdmin } = req.body;

        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(400).json({message: "email already exists" })
        }

        //hash the password
        // const saltRound = 10
        // const hash_password = await bcrypt.hash(password, saltRound);

        const userCreate = await User.create({ username, email, phone, password, isAdmin });

        res.status(200).json({
            msg: "Registration Successful",
            token: await userCreate.generateToken(),
            userId: userCreate._id.toString(),
        });
    } catch (error) {
        // res.status(500).send("internal server error");
        next(error);
    }

}


//login

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const userExist = await User.findOne({ email });

        if (!userExist) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // const user = await bcrypt.compare(password, userExist.password);
        const user = await userExist.comparePassword(password);

        if (user) {
            res.status(200).json({
                message: "Login Successful",
                token: await userExist.generateToken(),
                userId: userExist._id.toString(),
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }

    } catch (error) {
        res.status(500).json("internal server error");
    }

}



//User lOGIC

const user = async (req, res) => {
    try {
        const userData = req.user;
        console.log(userData);
         return res.status(200).json({userData});
    } catch (error) {
        console.log(` error from user route ${error}`);

    }
}



module.exports = { home, register, login, user };