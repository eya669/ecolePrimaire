//import mongoose module
const mongoose = require('mongoose');
//create player shema
const noteSchema = mongoose.Schema(
    {
        note: Number,
        evaluation: String,
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Course',
            required: true,
        },
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

    }
    
);
//affect model name to shema
const note = mongoose.model("Note", noteSchema);
//make import 
module.exports = note;
