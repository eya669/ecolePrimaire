const mongoose = require('mongoose');
//create user shema
const userSchema = mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: String,
    password: String,
    tel: String,
    adresse: String,
    role: String,
    avatar: String,
    cv: String,
    speciality: String,
    telChild: String,
    isActive: {
      type: Boolean,
      default: false, // Utilisateur non validé par défaut
    },
    courses: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course" //model Name
    }]

  }
);
// Pre-save hook to adjust 'isActive' based on role
userSchema.pre('save', function (next) {
  // Check if the role is 'teacher', and if so, set isActive to false
  if (this.role === 'teacher') {
    this.isActive = false;
  } else {
    this.isActive = true; // Default for other roles
  }
  next(); // Continue with saving
});

//affect model name(user) to shema
const user = mongoose.model("User", userSchema);
//make import 
module.exports = user;