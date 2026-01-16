const db = require("../db");

exports.getAadharUser = (filters, callback) => {
    const sql = "CALL sp_get_aadhar_list(?, ?, ?, ?)";

    const params = [
        filters.aadhar_number,
        filters.state_name,
        filters.city_name,
        filters.dob
    ];

    console.log("CALLING SP WITH:", params);

    db.query(sql, params, callback);
};
