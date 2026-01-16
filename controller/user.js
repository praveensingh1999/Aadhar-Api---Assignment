const User = require("../models/user");

exports.getAadharUser = (req, res) => {
    try {
        console.log("REQ BODY:", req.body);

        const {
            aadhar_number = null,
            state_name = null,
            city_name = null,
            dob = null
        } = req.body || {};

        User.getAadharUser(
            { aadhar_number, state_name, city_name, dob },
            (err, result) => {
                if (err) {
                    console.error("DB ERROR:", err);
                    return res.status(500).json({
                        status: false,
                        message: "Database Error",
                        error: err
                    });
                }

                // MySQL SP returns array of arrays
                const rows = result[0] || [];

                // Format DOB
                const formatted = rows.map(r => {
                    if (r.dob) {
                        const d = new Date(r.dob);
                        r.dob = `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth()+1).padStart(2, '0')}-${d.getFullYear()}`;
                    }
                    return r;
                });

                return res.status(200).json({
                    status: true,
                    message: "Data Loaded Successfully",
                    data: formatted,
                    error: null
                });
            }
        );

    } catch (error) {
        console.error("SERVER ERROR:", error);
        res.status(500).json({
            status: false,
            message: "Server Error",
            error: error.message
        });
    }
};
