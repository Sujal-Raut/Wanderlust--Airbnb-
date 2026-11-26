const passport = require("passport"); // middleware for authentication
const passportLocalMongoose = require("passport-local-mongoose"); // to automate authentication process which includes hashing, storing credentials in mongoose
const passportLocal = require("passport-local"); // Strategy to login by username and password

app.use(passport.initialize()); // initializes passport
app.use(passport.seesion()); // storing the credentials in session or to connect passport data with session

passport.use(new LocalStrategy(User.authenticate())); // Which strategy we are going to use while authenticating simultaneously

passport.serializeUser(User.serializeUser()); // storing the user data (Credentials)
passport.desrialiseUser(User.desrialiseUser()); // re intialzing when user comes back but until session ends
