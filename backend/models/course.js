//import mongoose module
const mongoose = require('mongoose');
//create player shema
const courseSchema = mongoose.Schema(
    {
        name: String,
        description: String,
        dure: String,
        uId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true // Make it required if a course must have a user
        },
        teacher: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }, // Enseignant du cours
        students: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User'
            }

        ],
        pendingStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
        // Étudiants inscrits
        notes: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Note',
        }], // 
    }
);
//affect model name to shema
const course = mongoose.model("Course", courseSchema);
//make import 
module.exports = course;
