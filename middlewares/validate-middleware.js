

const validate = (schema) => async (req, res, next) => {
    try {
        const parseBody = await schema.parseAsync(req.body);
        req.body = parseBody;
        next();
    } catch (err) {
        const status = 422;
        const message = "Fill the input properly"
        const extraDetails = err.errors[0].message;
        
        
        const error = {
            status,
            message,
            extraDetails,
        }
        console.log(error);
        // res.status(400).json({ msg: message, });
        next(error);
    }
};

module.exports = validate;



// const validate = (schema) => async (req, res, next) => {
//     try {
//         const parsedBody = await schema.parseAsync(req.body);
//         req.body = parsedBody;
//         next();
//     } catch (err) {

//         const message = err?.issues?.[0]?.message || "Invalid input";

//         return res.status(400).json({
//             msg: message,
//         });
//     }
// };

// module.exports = validate;