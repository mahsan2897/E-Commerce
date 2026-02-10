const validator = require('validator');


function validateSignup(req) {
    const {
        name,
        email,
        password,
        age,
        gender
    } = req.body;

    if (!name){
        throw new Error("Name is required")
    }else if(!validator.isEmail(email)){
        throw new Error("Invalid Email Address!")
    }else if(!validator.isStrongPassword(password)){
        throw new Error("Password is not strong enough")
    }else if(!age || age < 18 || age > 50){
        throw new Error("Age must be between 18 and 50")
    }else if(!gender || !['male', 'female', 'other'].includes(gender.toLowerCase())){
        throw new Error("Please select a valid gender (male, female, or other)")
    }

}


function validateLogin(req){ 
    const {email, password} = req.body;

    if(!validator.isEmail(email)){
        throw new Error("Invalid Email Address!")
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("Password is not strong enough")
    }

}



module.exports = {
    validateSignup,
    validateLogin
}