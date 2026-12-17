const User = require("../models/user.js");

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signUp.ejs");
};

module.exports.signup = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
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
    req.flash("success", "Welcome back!");
    res.redirect(res.locals.redirectUrl || "/listings");
};

module.exports.logout = (req, res) => {
    req.logout((errors) => {
        if (errors) {
            return next(errors);
        }
    });
    req.flash("success", "Logged you out!");
    res.redirect("/listings");
};
<%#------------------------------------------------------------------------------%>
module.exports.demoLogin = async (req, res, next) => {
    if (req.isAuthenticated()) {
        return res.redirect("/listings");
    }

    const demoUsername = process.env.DEMO_USERNAME;
    if (!demoUsername) {
        req.flash("error", "Demo login is currently unavailable.");
        return res.redirect("/listings");
    }

    const demoUser = await User.findOne({ username: demoUsername });
    if (!demoUser) {
        req.flash("error", "Demo account not found.");
        return res.redirect("/listings");
    }

    req.login(demoUser, (err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "Logged in as Demo User! You can now add, edit, and delete your listings.");
        return res.redirect("/listings");
    });
};
<%#------------------------------------------------------------------------------%>
