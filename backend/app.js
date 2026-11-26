//import express module
const express = require('express');

//import body-parser module
const bodyParser = require('body-parser');
//import mongoose module
const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/ecoleDB');
//import bcrypt module
const bcrypt = require('bcrypt');
//import jsonwebtoken module
const jwt = require('jsonwebtoken');
//import express session module
const session = require('express-session');
//import multer module
const multer = require('multer');
//import paath module
const path = require('path');
//create express application (app)
const app = express();


//app configuration
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
//importation du model
const User = require("./models/user");
const Course = require("./models/course");
const Note = require("./models/note");
const course = require('./models/course');
// Security configuration
app.use((req, res, next) => {
  //* n'importe quelle FN
  res.setHeader("Access-Control-Allow-Origin", "*");

  res.setHeader(

    "Access-Control-Allow-Headers",

    "Origin, Accept, Content-Type, X-Requested-with, Authorization"

  );

  res.setHeader(

    "Access-Control-Allow-Methods",

    "GET, POST, DELETE, OPTIONS, PATCH, PUT"

  );

  next();

});
//configuration path
app.use('/images', express.static(path.join('backend/images')))
const MIME_TYPE = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg'
}
const storageConfig = multer.diskStorage({
  // destination
  destination: (req, file, cb) => {
    const isValid = MIME_TYPE[file.mimetype];
    if (isValid) {
      cb(null, 'backend/images')
    }
  },
  filename: (req, file, cb) => {
    const name = file.originalname.toLowerCase().split(' ').join('-');
    const extension = MIME_TYPE[file.mimetype];
    const imgName = name + '-' + Date.now() + '-crococoder-' + '.' +
      extension;
    cb(null, imgName);
  }
});

//security session
const secretKey = 'croco2024';
app.use(session({
  secret: secretKey,
}));


// Middleware pour servir les fichiers statiques (ex: fichiers PDF)
app.use('/uploads', express.static(path.join('backend/uploads')));

// Types MIME pour les fichiers PDF
const MIME_TYPE2 = {
  'application/pdf': 'pdf'
};

const storageConfigPdf = multer.diskStorage({
  // Destination du fichier
  destination: (req, file, cb) => {
    const isValid = MIME_TYPE2[file.mimetype];
    if (isValid) {
      cb(null, 'backend/uploads');
    } else {
      cb(new Error('Invalid mime type'), false);
    }
  },
  // Génération du nom de fichier
  filename: (req, file, cb) => {
    const name = file.originalname.toLowerCase().split(' ').join('-');
    const extension = MIME_TYPE2[file.mimetype];
    const fileName = name + '-' + Date.now() + '-crococoder.' + extension;
    cb(null, fileName);
  }
});

//traitement logique des requetes
//business logic
//add user (signup students)
app.post("/users/signupStudent", multer({ storage: storageConfig }).single('img'), (req, res) => {
  //console.log("Here into BL:Add Match", req.body);
  //let user=new User(req.body);
  User.findOne({ email: req.body.email }).then(
    (doc) => {
      //console.log("user",doc);
      if (doc) {
        res.json({ msg: "user exist" })
      } else {
        bcrypt.hash(req.body.password, 10).then(
          (cryptedPwd) => {
            //console.log("here crypted pwd",cryptedPwd);
            req.body.password = cryptedPwd;

            (req.file) ?
              req.body.avatar = `http://localhost:3000/images/${req.file.filename}` :
              req.body.avatar = `http://localhost:3000/images/avataar.jpg `;


            let userObj = new User(req.body);
            userObj.save();
            res.json({ isAdded: true });

          }
        );

      }
    }
  )

});



//add parent
app.post("/users/signupParent", multer({ storage: storageConfig }).single('img'), (req, res) => {
  console.log("Here into BL: Add user", req.body);

  // Vérifier si l'étudiant existe avec le numéro de téléphone fourni
  User.findOne({ tel: req.body.telChild }).then(student => {
    if (!student) {
      res.json({ isAdded: false, msg: "The child's phone number does not exist." });
    }

    // Vérifier si l'email est déjà utilisé
    User.findOne({ email: req.body.email }).then(doc => {
      if (doc) {
        res.json({ isAdded: false, msg: "The email is already in use" });
      } else {
        // Hachage du mot de passe
        bcrypt.hash(req.body.password, 10).then(cryptedPwd => {
          req.body.password = cryptedPwd;

          // Gestion de l'image
          req.file
            ? req.body.avatar = `http://localhost:3000/images/${req.file.filename}`
            : req.body.avatar = `http://localhost:3000/images/avataar.jpg`;

          let userObj = new User(req.body);
          userObj.save().then(() => {
            res.json({ isAdded: true });
          });
        });
      }
    });
  });
});


//add user (signup teacher)
app.post("/users/signupTeacher", multer({ storage: storageConfigPdf }).single('pdf'), (req, res) => {
  console.log("Here into BL:Add Teacher", req.body);

  // Vérifier si l'utilisateur avec l'email fourni existe déjà
  User.findOne({ email: req.body.email }).then((doc) => {
    if (doc) {
      // Si l'utilisateur existe déjà
      res.json({ msg: "L'utilisateur existe déjà." });
    } else {
      // Si l'utilisateur n'existe pas, hacher le mot de passe
      bcrypt.hash(req.body.password, 10).then((cryptedPwd) => {
        req.body.password = cryptedPwd;

        // Assigner l'URL du fichier PDF ou un placeholder s'il n'y a pas de fichier
        req.body.cv = req.file ? `http://localhost:3000/uploads/${req.file.filename}` : `http://localhost:3000/uploads/default.pdf`;

        // Créer et sauvegarder le nouvel utilisateur
        let userObj = new User(req.body);
        userObj.save().then(() => {
          // Répondre une fois l'utilisateur enregistré avec succès
          res.json({ isAdded: true });
        });
      });
    }
  });
});
//login
app.post("/users", (req, res) => {
  console.log("here into BL:login", req.body);
  //search user by email
  User.findOne({ tel: req.body.tel }).then(
    (doc) => {
      console.log("here doc by tel", doc);
      if (!doc) {
        res.json({ msg: "tel does not exist" });
      } else {
        if (!doc.isActive) {
          res.json({ msg: "Account not validated. Please wait for admin approval." });
        }

        //compare pwds
        bcrypt.compare(req.body.password, doc.password).then(
          (result) => {
            console.log("here res compare", result);
            if (result) {
              let userToSend = {
                id: doc._id,
                fName: doc.firstName,
                lName: doc.lastName,
                role: doc.role,
                tel: doc.tel,
                img: doc.avatar,
                status: doc.isActive,
                speciality: doc.speciality,
                telChild: doc.telChild
              }
              // If the user is valid, generate a JWT token
              const token = jwt.sign(userToSend, secretKey, { expiresIn: '1h' });
              console.log("here token", token);

              res.json({ msg: "welcome", user: token });
            } else {
              res.json({ msg: "check Password" });
            }
          }
        );
      }
    }
  );
}
);

//business logic :add Cource

app.post("/cources", (req, res) => {
  console.log("Here into BL:Add courses", req.body);

  User.findById(req.body.userId).then(
    (user) => {
      console.log("here user", user);

      if (!user) {
        res.json({ msg: "user not found" });
      }
      else {
        //add course
        const courseObj = new Course(
          {
            name: req.body.name,
            description: req.body.description,
            dure: req.body.dure,
            teacher: req.body.userId, // Enregistrer l'enseignant
            uId: user._id,//objId //valeur from users collection
            students: [] // Initialiser la liste des étudiants
          }
        );
        //savedcourse:success(object+_id)
        courseObj.save(
          (err, savedCourse) => {
            if (err) {
              res.json({ msg: "course not saved" })
            }
            else {
              //add savedCourse id into course attribute(user)
              user.courses.push(savedCourse._id);
              //update course attribute into users collection
              user.save();
              //saved rsponse to BE
              res.json({ msg: "Courses Added" });
            }
          }
        );

      }
    }
  );
});


//get all students
app.get("/users", (req, res) => {
  User.find({ role: "student" }).populate({
    path: 'courses',  // Peupler les cours
    select: 'name teacher',  // Sélectionner le nom du cours et l'ID de l'enseignant (uId)
    populate: {         // Sous-population pour l'enseignant (uId)
      path: 'teacher',      // Peupler les informations de l'enseignant
      model: 'User',    // Utiliser le modèle User pour peupler l'enseignant
      select: 'firstName lastName'  // Récupérer les noms et prénoms des enseignants
    }
  }).then(
    (docs) => {
      console.log("documents found ", docs);
      res.json({ students: docs });
    }

  );
});
//get all teacher
app.get("/users/teacher", (req, res) => {
  User.find({ role: "teacher" })
    .populate({
      path: 'courses', // Peupler les cours
      populate: {
        path: 'students', // Peupler les étudiants associés à chaque cours
        select: 'firstName lastName' // Sélectionner les noms des étudiants
      }
    })
    .then((docs) => {
      console.log("documents found ", docs);
      res.json({ teacher: docs });
    })

});
//get userby id
app.get("/users/:id", (req, res) => {
  let userId = req.params.id;

  User.findById(userId).then(
    (doc) => {
      res.json({ user: doc });
    }
  );
});
//get all courses
app.get("/cources", (req, res) => {
  Course.find().populate('uId', 'firstName lastName')
    .populate('students', 'firstName lastName').then(
      (docs) => {
        console.log("Here all cources from collection", docs);

        res.json({ cources: docs });
      }
    );
});
//get courses teacher
app.get("/cources/teacher/:teacherId", (req, res) => {
  const teacherId = req.params.teacherId; // Récupérer l'ID de l'enseignant depuis l'URL
  console.log("Teacher ID received:", teacherId);
  // Rechercher les cours correspondant à cet enseignant
  Course.find({ teacher: teacherId })
    .populate('teacher', 'firstName lastName') // Facultatif : Récupérer les informations de l'enseignant
    .then((courses) => {
      console.log("Courses found:", courses); // Vérifie ce qui est trouvé
      res.json({ courses }); // Renvoie les cours trouvés
    })
    .catch((error) => {
      console.error("Error retrieving courses:", error); // Affiche l'erreur dans la console
      res.status(500).json({ message: "Erreur lors de la récupération des cours." });
    });
});
//get courses student
app.get("/cources/student/:studentId", (req, res) => {
  const studentId = req.params.studentId; // Récupérer l'ID de student depuis l'URL
  console.log("Student ID received:", studentId);
  // Rechercher les cours correspondant à  studentId
  Course.find({ students: studentId })
    .populate('students', 'firstName lastName')
    .populate('teacher', 'firstName lastName') // Facultatif : Récupérer les informations de student
    .then((courses) => {
      console.log("Courses found:", courses); // Vérifie ce qui est trouvé
      res.json({ courses }); // Renvoie les cours trouvés
    })

});
// get  student par ID teacher( get students  teacher)
app.get('/users/students/teacher/:teacherId', (req, res) => {
  const teacherId = req.params.teacherId;

  // Rechercher tous les cours associés à l'enseignant
  Course.find({ teacher: teacherId })
    .populate({
      path: 'students', // Peupler les étudiants
      populate: {
        path: 'courses', // Peupler les cours des étudiants
        model: 'Course' // Modèle de cours
      }
    })
    .then((courses) => {
      if (!courses || courses.length === 0) {
        return res.status(404).json({ message: "Aucun cours trouvé pour cet enseignant." });
      }

      // Récupérer tous les étudiants uniques
      const students = courses.flatMap(course => course.students);
      const uniqueStudents = [...new Map(students.map(student => [student._id, student])).values()];

      res.json({ students: uniqueStudents });
    })
    .catch((error) => {
      console.error('Error fetching students:', error);
      res.status(500).json({ message: "Erreur lors de la récupération des étudiants." });
    });
});





//get all notes
app.get("/notes", (req, res) => {
  Note.find()
    .populate('course', 'name') // Récupère le nom du cours
    .populate('student', 'firstName lastName') // Récupère le nom complet de l'étudiant
    .populate({
      path: 'course',
      populate: {
        path: 'teacher', // Peupler le champ 'teacher' à partir du 'course'
        select: 'firstName lastName' // Récupère uniquement le prénom et le nom de l'enseignant
      }
    }).then(docs => {
      console.log("Here all notes with details from collection", docs);
      res.json({ notes: docs });
    })

});
//get teacher notes
app.get("/notes/teacher/:id", (req, res) => {
  const teacherId = req.params.id;

  // Rechercher les cours enseignés par l'enseignant
  Course.find({ teacher: teacherId })
    .then((courses) => {
      const courseIds = courses.map(course => course._id); // Récupérer les IDs des cours

      // Rechercher toutes les notes liées aux cours de l'enseignant
      Note.find({ course: { $in: courseIds } })
        .populate('course', 'name') // Ajouter le nom du cours
        .populate('student', 'firstName lastName') // Ajouter le nom de l'étudiant
        .then((notes) => {
          console.log("Here all notes for teacher", notes);
          res.json({ notes: notes });
        });

    });

});
//get student notes
// Route pour récupérer les notes d'un étudiant
app.get("/notes/student/:id", (req, res) => {
  const studentId = req.params.id;

  // Rechercher toutes les notes liées à cet étudiant
  Note.find({ student: studentId })
    .populate('course', 'name') // Ajouter le nom du cours
    .populate('student', 'firstName lastName')
    .populate({
      path: 'course',
      populate: {
        path: 'teacher',
        select: 'firstName lastName' // Sélection des noms de l'enseignant
      }
    }) // Ajouter le nom de l'étudiant (facultatif, car c'est l'étudiant connecté)
    .then((notes) => {
      console.log("Here all notes for student", notes);
      res.json({ notes: notes });
    });

});

//edit cources
app.put("/cources", (req, res) => {
  console.log("Here into BL:Edit cour", req.body);
  let newCour = req.body;
  Course.updateOne({ _id: newCour._id }, newCour).then(
    (result) => {
      if (result.nModified == 1) {
        res.json({ msg: "ok" });
      } else {
        res.json({ msg: "not ok" });
      }
    }
  );
})
//get cource by id
app.get("/cources/:id", (req, res) => {
  console.log("Here into BL:Get cource by id");
  let courceId = req.params.id;
  Course.findById(courceId).then(
    (doc) => {
      res.json({ cource: doc });
    }
  );
});
//get note by id
app.get("/notes/:id", (req, res) => {
  console.log("Here into BL:Get note by id");
  let noteId = req.params.id;
  Note.findById(noteId).then(
    (doc) => {
      res.json({ note: doc });
    }
  );
});

//delete courses 
app.delete("/cources/:id", (req, res) => {
  let courceId = req.params.id;
  Course.deleteOne({ _id: courceId }).then(
    (result) => {
      console.log(result);
      if (result.deletedCount == 1) {
        res.json({ isDeleted: true });

      } else {
        res.json({ isDeleted: false });

      }
    }
  );
});
//delete student 
app.delete("/users/:id", (req, res) => {
  let userId = req.params.id;
  User.deleteOne({ _id: userId }).then(
    (result) => {
      console.log(result);
      if (result.deletedCount == 1) {
        res.json({ isDeleted: true });

      } else {
        res.json({ isDeleted: false });

      }
    }
  );
});
//delete teacher 
app.delete("/users/teacher/:id", (req, res) => {
  let userId = req.params.id;
  User.deleteOne({ _id: userId }).then(
    (result) => {
      console.log(result);
      if (result.deletedCount == 1) {
        res.json({ isDeleted: true });

      } else {
        res.json({ isDeleted: false });

      }
    }
  );
});
//delete note 
app.delete("/note/:id", (req, res) => {
  let noteId = req.params.id;
  Note.deleteOne({ _id: noteId }).then(
    (result) => {
      console.log(result);
      if (result.deletedCount == 1) {
        res.json({ isDeleted: true });

      } else {
        res.json({ isDeleted: false });

      }
    }
  );
});

//edit student
app.put("/users", (req, res) => {
  console.log("Here into BL:Edit student", req.body);
  let newStudent = req.body;
  User.updateOne({ _id: newStudent._id }, newStudent).then(
    (result) => {
      if (result.nModified == 1) {
        res.json({ msg: "ok" });
      } else {
        res.json({ msg: "not ok" });
      }
    }
  );
});
//edit teacher
app.put("/users/teacher", (req, res) => {
  console.log("Here into BL:Edit teacher", req.body);
  let newTeacher = req.body;
  User.updateOne({ _id: newTeacher._id }, newTeacher).then(
    (result) => {
      if (result.nModified == 1) {
        res.json({ msg: "ok" });
      } else {
        res.json({ msg: "not ok" });
      }
    }
  );
});
//edit Note
app.put("/notes", (req, res) => {
  console.log("Here into BL:Edit note", req.body);
  let newNote = req.body;
  Note.updateOne({ _id: newNote._id }, newNote).then(
    (result) => {
      if (result.nModified == 1) {
        res.json({ msg: "ok" });
      } else {
        res.json({ msg: "not ok" });
      }
    }
  );
});
//add note
app.post("/notes", (req, res) => {
  console.log("Here into BL: Add note", req.body);

  // Vérifie que les données requises sont présentes
  if (!req.body.note || !req.body.evaluation || !req.body.course || !req.body.student) {
    res.json({ msg: "Missing required fields" });
  }

  // Vérifie que l'étudiant existe
  Course.findById(req.body.student).then(student => {
    if (!student) {
      res.json({ msg: "Student not found" });
    }

    // Vérifie que le cours existe
    Course.findById(req.body.course).then(course => {
      if (!course) {
        return res.status(404).json({ msg: "Course not found" });
      }

      // Crée une nouvelle note
      const noteObj = new Note({
        note: req.body.note,
        evaluation: req.body.evaluation,
        course: req.body.course,
        student: req.body.student
      });

      // Sauvegarde la note
      noteObj.save()
        .then(savedNote => {
          // Ajoute l'ID de la note au tableau des notes du cours
          course.notes.push(savedNote._id);
          // Sauvegarde le cours mis à jour
          course.save();
        }).then(
          (res) => {
            res.json({ msg: "Note added successfully" });

          }
        );


    });
  });
});

// valider teacher
app.put('/users/validate/:id', async (req, res) => {
  try {
    const teacherId = req.params.id;

    // Recherche l'utilisateur par ID
    const user = await User.findById(teacherId);
    if (!user) {
      res.json({ msg: 'Utilisateur introuvable' });
    }
    // Mettre à jour la propriété isActive à true
    User.updateOne({ isActive: false }, { isActive: true }).then(
      (user) => {
        console.log('Utilisateur mis à jour:', user);
      }
    );


    res.json({ msg: 'Enseignant validé avec succès.' });
  } catch (error) {
    res.json({ msg: 'Erreur serveur', error });
  }
});

//demande pour s'inscrir dans un cours
app.post('/cources/subscribe', async (req, res) => {
  try {
    const { courseId, studentId } = req.body;

    const course = Course.findById(courseId);
    if (!course) {
      res.json({ msg: 'Cours introuvable' });
    }

    if (
      course.students.includes(studentId) ||
      course.pendingStudents.includes(studentId)
    ) {
      res.json({ msg: 'Demande déjà en cours ou approuvée' });
    }

    course.pendingStudents.push(studentId);
    course.save();

    res.json({ msg: 'Enrollment pending validation' });
  } catch (error) {
    res.status(500).json({ msg: 'Erreur serveur', error });
  }
});

//affectation  students to one teacher in course
app.post('/cources/assign', async (req, res) => {
  try {
    const { courseId, teacherId, studentIds } = req.body;

    // Étape 1 : Trouver le cours à modifier
    const course = await Course.findById(courseId);
    if (!course) {
      return res.json({ msg: 'Cours introuvable' });
    }

    // Étape 2 : Affecter un enseignant s'il n'est pas déjà défini
    if (!course.teacher) {
      course.teacher = teacherId;
    }

    // Étape 3 : Ajouter les étudiants tout en conservant les anciens
    course.students = [...new Set([...course.students, ...studentIds])];

    // Étape 4 : Sauvegarder les modifications
    await course.save();

    // Étape 5 : Retourner une réponse de succès
    res.status(200).json({ msg: 'Affectation réussie', course });
  } catch (error) {
    console.error('Erreur serveur:', error);
    res.status(500).json({ msg: 'Erreur serveur', error });
  }
});

//search teacher à travers  speciality
app.post("/users/searchTeacher", (req, res) => {
  const speciality = req.body.speciality;

  User.find({ speciality: speciality, role: "teacher" })
    .then((teachers) => {
      res.json({ search: teachers });
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
});
//get courses  affected by admin
app.get('/cources/admin/:teacherId', (req, res) => {
  const { teacherId } = req.params;

  console.log("Requête reçue pour l'enseignant ID:", teacherId); // Ajout de log

  Course.find({ teacher: teacherId })
    .populate('students', 'firstName lastName email')  // Inclure les étudiants
    .populate('teacher', 'firstName lastName email')   // Inclure l'enseignant
    .then(courses => {
      console.log("Cours trouvés:", courses); // Log des cours trouvés
      if (courses.length === 0) {
        return res.status(404).json({ msg: 'Aucun cours trouvé pour cet enseignant' });
      }
      res.status(200).json({ courses });
    })
    .catch(error => {
      console.error('Erreur serveur:', error);
      res.status(500).json({ msg: 'Erreur serveur', error });
    });
});

// routes/adminRoutes.js
//approve students
app.post('/cources/approve', async (req, res) => {
  try {
    const { courseId, studentId, action } = req.body; // action: 'approve' or 'reject'

    const course = await Course.findById(courseId);
    if (!course) {
      res.json({ msg: 'Cours introuvable' });
    }

    if (!course.pendingStudents.includes(studentId)) {
      res.json({ msg: 'Aucune demande en attente pour cet étudiant' });
    }

    // Retirer l'étudiant de la liste des inscriptions en attente
    course.pendingStudents = course.pendingStudents.filter(
      (id) => id.toString() !== studentId
    );

    if (action === 'approve') {
      // Ajouter l'étudiant à la liste des inscrits
      course.students.push(studentId);

      // Ajouter le cours à la liste des cours de l'étudiant
      const student = await User.findById(studentId);
      student.courses.push(courseId);
      await student.save();
    }

    await course.save();

    res.json({ msg: `Inscription ${action === 'approve' ? 'approuvée' : 'rejetée'} avec succès` });
  } catch (error) {
    res.json({ msg: 'Erreur serveur', error });
  }
});


// récupérer les cours avec les étudiants en attente
app.get('/cources/students/pending', (req, res) => {
  Course.find()
    .populate('pendingStudents').populate('teacher', 'firstName lastName')
    .then(
      (docs) => {
        res.json({ courses: docs });
      }
    )


});

//recupérer les cours et note child for parent
app.get('/users/searchCoursesByChild/:telChild', (req, res) => {
  const { telChild } = req.params;

  User.findOne({ tel: telChild })
    .then(child => {
      if (!child) {
        return res.json({ message: "Child not found" });
      }

      // Trouver les notes de l'enfant
      return Note.find({ student: child._id }).populate({
        path: 'course',
        populate: {
          path: 'teacher',
          select: 'firstName lastName'
        }
      });
    })
    .then(notes => {
      res.json({ courses: notes });
    })

});






//make app importable from another files
module.exports = app;