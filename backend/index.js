const express = require("express");
const app = express();
const cors = require("cors");
const session = require("express-session");
const cookieparser = require("cookie-parser");
const mongoose = require("mongoose");
app.use(express.json());
app.use(cors());
app.use(cookieparser());
app.use(session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60000, httpOnly: false, domain: "localhost" }
}));

//connect
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/Medumine');
    }
    catch (error) {
        console.log(error);
    }
}
connectDB();


//schema
const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    address: {
        type: String,
        require: true
    },
    contact: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    }
});


const loginSchema = new mongoose.Schema({

    email: {
        type: String,
        require: true,
        unique: true,
    },
    password: {
        type: String,
        require: true,
    },
    usertype: {
        type: String,
        require: true,
    }
});

const medicalSchema = new mongoose.Schema({
    StoreName: {
        type: String,
        require: true,
    },
    Owner: {
        type: String,
        require: true,
    },
    License: {
        type: String,
        require: true,
    },
    Address: {
        type: String,
        require: true,
    },
    Contact: {
        type: String,
        require: true,
    },

    Email: {
        type: String,
        require: true,
        unique: true,
    },
});

const medicineSchema = new mongoose.Schema({
    Name: {
        type: String,
        require: true,
    },
    Type: {
        type: String,
        require: true,
    },
    Company: {
        type: String,
        require: true,
    },
    License: {
        type: String,
        require: true,
        unique: true,
    },

    Desc: {
        type: String,
        require: true,
    },
    Purpose: {
        type: String,
        require: true,
    },
    Price: {
        type: String,
        require: true,
    },
    Email: {
        type: String,
        require: true
    }
});


//model 
const adminData = new mongoose.model('adminData', adminSchema);
adminData.createIndexes();
const loginData = new mongoose.model('loginData', loginSchema);
loginData.createIndexes();
const medicalData = new mongoose.model('medicalData', medicalSchema);
medicalData.createIndexes();
const medicineData = new mongoose.model('medicineData', medicineSchema);
medicineData.createIndexes();

//api
app.get('/', (req, res) => {
    res.send("Api is working.....");
});

//adminReg
app.post('/admin_registration', async (req, res) => {
    try {
        console.log(req.body);
        const nm = req.body.name;
        const add = req.body.address;
        const ct = req.body.contact;
        const em = req.body.email;
        const pass = req.body.password;
        const uType = 'Admin';

        let adminObj = new adminData({ name: nm, address: add, contact: ct, email: em });
        let loginObj = new loginData({ email: em, password: pass, usertype: uType });


        let adminResult = await adminObj.save();
        let loginResult = await loginObj.save();

        adminResult = await adminResult.toObject();
        if (adminResult) {
            console.log(adminResult);
            res.json(adminResult);
        }
    }
    catch (error) {
        console.log(error);
        res.json({
            Error: "something went wrong"
        })
    }
})


//medicalReg
app.post('/medical_registration', async (req, res) => {
    try {
        console.log(req.body);
        const stnm = req.body.storeName;
        const add = req.body.address;
        const ct = req.body.contact;
        const em = req.body.email;
        const pass = req.body.password;
        const li = req.body.license;
        const nm = req.body.owner;
        const uType = 'Medical';

        let medicalObj = new medicalData({ StoreName: stnm, Owner: nm, License: li, Address: add, Contact: ct, Email: em });
        let loginObj = new loginData({ email: em, password: pass, usertype: uType });


        let medicalResult = await medicalObj.save();
        let loginResult = await loginObj.save();

        medicalResult = await medicalResult.toObject();
        if (medicalResult) {
            console.log(medicalResult);
            res.json(medicalResult);
        }
    }
    catch (error) {
        console.log(error);
        res.json({
            Error: "something went wrong"
        })
    }
});


app.get('/show_all_medicals', async (req, res) => {

    //fetch the data from mongodb
    const med_data = await medicalData.find();
    console.log(med_data);

    //send to client
    res.send(med_data);
});



app.get('/show_all_admin', async (req, res) => {

    //fetch the data from mongodb
    const admin_data = await adminData.find();
    console.log(admin_data);

    //send to client
    res.send(admin_data);
});

app.post("/get_medical", async (req, res) => {
    try {
        const em = req.body.id;
        console.log(em);
        const medicals = await medicalData.findOne({ Email: em });
        console.log(medicals);
        res.json(medicals);
    } catch (e) {
        console.log("Error : Problem", e);
        res.status(500).json({ error: 'server error' });
    }
});


//update medical
app.post('/update_medical', async (req, res) => {
    try {
        console.log(req.body);
        const stnm = req.body.storeName;
        const add = req.body.address;
        const ct = req.body.contact;
        const em = req.body.email;
        const li = req.body.license;
        const nm = req.body.owner;

        const filter = { Email: em };
        const update = { Owner: nm, StoreName: stnm, Address: add, Contact: ct, License: li };


        //await is compulsory   awe
        //new:true -> return original document after change

        const result = await medicalData.findOneAndUpdate(filter, update, { new: true });

        console.log(result);
        res.json({
            data: 'success',
            msg: 'Data saved successfully'
        });
    }
    catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot save changes'
        });
    }
});


//Delete Medical
app.post('/delete_medical', async (req, res) => {
    console.log(req.body);
    const em = req.body.id;
    const result = medicalData.deleteOne({ Email: em }).then(function () {
        loginData.deleteOne({ email: em }).then(function () {
            res.json({ msg: "Data and Login deleted Successfully" })
        }).catch(function (e) {
            res.json({ msg: "data deleted but login deltion failed" });
        });
    });
});

//fetch medicine
app.post('/fetchmedicinedetails', async (req, res) => {
    try {
        const id = req.body.id;
        console.log(id);
        const medicine = await medicineData.findOne({ _id: id });
        console.log("details fetched", medicine);
        res.json(medicine);
    } catch (e) {
        console.log("Error : Problem", e);
        res.status(500).json({ error: 'server error' });
    }
});


//update Medicine
app.post('/savemedicinechanges', async (req, res) => {
    try {

        console.log(req.body);

        const id = req.body.id;
        const nm = req.body.medicineName;
        const tp = req.body.medicineType;
        const pp = req.body.medicinePurpose;
        const cp = req.body.medicineCompany;
        const pr = req.body.medicinePrice;
        const desc = req.body.medicineDesc;
        const li = req.body.medicineLicense;

        // Update only if this medicine belongs to the logged-in medical store
        const filter = {
            _id: id,
            Email: session.email
        };
        const update = {
            Name: nm,
            Type: tp,
            Purpose: pp,
            Company: cp,
            Price: pr,
            License: li,
            Desc: desc
        };
        const result = await medicineData.findOneAndUpdate(
            filter,
            update,
            { new: true }
        );
        if (!result) {
            return res.status(404).json({
                data: "error",
                msg: "Medicine not found or you are not authorized."
            });
        }
        console.log(result);
        res.json({
            data: "Success",
            msg: "Data Saved Successfully"
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            data: "error",
            msg: "Cannot save changes"
        });
    }
});


// Delete Medicine
app.post('/deletemedicine', async (req, res) => {
    try {
        console.log(req.body);
        const id = req.body.id;
        const result = await medicineData.findOneAndDelete({
            _id: id,
            Email: session.email
        });
        if (!result) {
            return res.status(404).json({
                msg: "Medicine not found or you are not authorized."
            });
        }
        res.json({
            msg: "Medicine deleted successfully"
        });
    }
    catch (e) {
        console.log(e);
        res.status(500).json({
            msg: "Unable to delete medicine"
        });
    }
});

//fetchpass
app.post('/fetchpass', async (req, res) => {
    try {
        const em = session.email;
        const user = await loginData.findOne({ email: em });
        console.log("details fetched", user);

        res.json(user);
    }
    catch (e) {
        console.log(e);
        res.status(500).json({ error: 'server error' });
    }
});


//update pass
app.post('/changepass', async (req, res) => {

    try {
        console.log(req.body);
        const em = session.email;
        const pass = req.body.pass;

        const filter = { email: em };
        const update = { password: pass };

        const result = await loginData.findOneAndUpdate(filter, update, { new: true });

        console.log("after changing pass", result);
        res.json({
            data: "Success",
            msg: "password changed Successfully"
        })
    }
    catch (e) {
        console.log(e);
        resp.json({
            data: 'error',
            msg: 'Cannot save changes'
        });
    }
});

//Login
app.post("/loginUser", async (req, res) => {
    try {
        console.log("received", req.body);
        const em = req.body.email;
        const pasw = req.body.pass;

        const user = await loginData.findOne({ email: em, password: pasw });
        console.log(user);

        if (user) {
            session.email = em;
            session.usertype = user.usertype;
            session.isLoggedIn = true;
            console.log("After login the session : ", session);
            res.json(user);
        }
        else {
            res.json({ error: 'Invalid user' });
        }

    } catch (e) {
        console.log("Error : Problem");
        console.log(e);
        res.status(500).json({ error: 'server error' });
    }
});

//session checking user
app.get("/isUser", async (req, res) => {
    console.log("The session is : ", session);
    if (session.isLoggedIn) {
        res.json({
            "usertype": session.usertype,
            "email": session.email
        });
    }
    else {
        res.json({
            "usertype": "No User"
        });
    }
});

//session remove when logout
app.get("/logout", async (req, res) => {
    console.log("Call of logout by ", session.email);
    session.isLoggedIn = false;
    session.email = "";
    session.usertype = ""
    res.json({
        "msg": "success"
    });
});

//reg medicine
app.post('/medicine_registration', async (req, res) => {
    try {
        const nm = req.body.medicineName;
        const tp = req.body.medicineType;
        const cp = req.body.medicineCompany;
        const pp = req.body.medicinePurpose;
        const des = req.body.medicineDesc;
        const lc = req.body.medicineLicense;
        const pc = req.body.medicinePrice;

        const medicineObj = new medicineData({ Name: nm, Type: tp, Company: cp, Purpose: pp, Desc: des, License: lc, Price: pc, Email: session.email });

        let medicineresult = await medicineObj.save();
        medicineresult = medicineresult.toObject();

        if (medicineresult) {
            console.log(medicineresult);
            res.send(medicineresult);
        }
    }
    catch (e) {
        console.log(e);
    }
})

//show medicine
app.get('/show_all_medicines', async (req, res) => {
    try {
        const medicine_data = await medicineData.find({
            Email: session.email
        });
        res.send(medicine_data);
    }
    catch (err) {
        console.log(err);
        res.status(500).send("Error");
    }
});

//search medicines (public)
app.post("/searchMed", async (req, res) => {
    try {
        const search = req.body.search.trim();
        if(!search || search===""){
            return res.json([]);
        }
        console.log(search);
        let data = await medicineData.aggregate([
            {
                $match: {
                     Name:{ $regex: search, $options: "i" } 
                }
            },
            {
                $lookup: {
                    from: "medicaldatas",
                    localField: "Email",
                    foreignField: "Email",
                    as: "store"
                }
            },
        ]);
        res.status(200).json(data);
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: "Server Error", error: e });
    }
});

app.listen(5000);