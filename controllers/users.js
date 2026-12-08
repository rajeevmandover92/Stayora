const User = require("../models/user.js");
const sendWelcomeEmail = require("../utils/mailer.js");

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};


module.exports.signup = async (req, res, next) => {
    try {
        let { username, email, password } = req.body;

        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }

            // Show success message
            req.flash("success", `Welcome to Stayora, ${username}`);

            // Redirect immediately
            res.redirect("/listings");

            // Send welcome email in the background
            sendWelcomeEmail(email, username)
                .then(() => {
                    console.log("Welcome email sent successfully!");
                })
                .catch((emailError) => {
                    console.error("Welcome email failed:", emailError);
                });
        });

    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};


module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

module.exports.login = async (req, res) => {
    let{username} = req.body;
    req.flash("success",`Welcome Back to Stayora, ${username}`);
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if(err){
            return next(err);
        }
        req.flash("success", "Logged out successfully!");
        res.redirect("/listings");
    });
};