


const adminMiddleware = async (req, res, next)=>{
    try {
        // console.log(req.user);
        const adminRole = req.user.isAdmin;
        if(!adminRole){
            return res.status(403).json({message:  "Access denied. User is not an admin."});
        }
        // res.status(200).json({msg: req.user.isAdmin});
        next();
    } catch (error) {
        next(error);
    }

};

module.exports = adminMiddleware;






// const adminMiddleware = (req, res, next) => {
//     try {
//         console.log("user:", req.user);

//         // 🔥 सबसे important check
//         if (!req.user || !req.user.isAdmin) {
//             return res.status(403).json({
//                 message: "Access denied. User is not an admin."
//             });
//         }

//         // ✅ अगर admin है तो आगे जाने दो
//         next();

//     } catch (error) {
//         next(error);
//     }
// };

module.exports = adminMiddleware;