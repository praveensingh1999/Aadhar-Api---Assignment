DELIMITER $$

DROP PROCEDURE IF EXISTS sp_get_aadhar_list $$
CREATE PROCEDURE sp_get_aadhar_list(
    IN p_aadhar_number CHAR(12),
    IN p_state_name VARCHAR(100),
    IN p_city_name VARCHAR(100),
    IN p_dob DATE,
    IN p_gender VARCHAR(10)
)
BEGIN
    SET @sql = '
        SELECT 
            a.aadhar_number,
            a.first_name,
            a.last_name,
            a.dob,
            a.gender,
            a.mobile_number,
            a.email_id,
            a.address,
            c.city_name,
            s.state_name
        FROM aadhar_users a
        JOIN city_master c ON a.city_id = c.tid
        JOIN state_master s ON a.state_id = s.tid
        WHERE 1 = 1
    ';

    -- Aadhaar number filter
    IF p_aadhar_number IS NOT NULL AND p_aadhar_number <> '' THEN
        SET @sql = CONCAT(@sql, ' AND a.aadhar_number = ''', p_aadhar_number, '''');
    END IF;

    -- State filter
    IF p_state_name IS NOT NULL AND p_state_name <> '' THEN
        SET @sql = CONCAT(@sql, ' AND s.state_name LIKE ''%', p_state_name, '%''');
    END IF;

    -- City filter
    IF p_city_name IS NOT NULL AND p_city_name <> '' THEN
        SET @sql = CONCAT(@sql, ' AND c.city_name LIKE ''%', p_city_name, '%''');
    END IF;

    -- DOB filter
    IF p_dob IS NOT NULL THEN
        SET @sql = CONCAT(@sql, ' AND DATE(a.dob) = ''', p_dob, '''');
    END IF;

    -- Gender filter
    IF p_gender IS NOT NULL AND p_gender <> '' THEN
        SET @sql = CONCAT(@sql, ' AND a.gender = ''', p_gender, '''');
    END IF;

    SET @sql = CONCAT(@sql, ' ORDER BY a.tid ASC');

    PREPARE stmt FROM @sql;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;

END $$

DELIMITER ;
