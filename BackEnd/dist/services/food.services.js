"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFood = exports.updateFood = exports.createFood = exports.getFoodById = exports.getAllFoods = void 0;
const db_config_1 = require("../config/db.config");
const getAllFoods = async () => {
    try {
        debugger;
        return await new Promise((resolve, reject) => {
            db_config_1.db.query("SELECT * FROM food_items", (err, results) => {
                if (err)
                    return reject(err);
                resolve(results);
            });
        });
    }
    catch (err) {
        throw err;
    }
};
exports.getAllFoods = getAllFoods;
const getFoodById = async (id) => {
    try {
        const fid = Number(id);
        //  console.log("getFoodbyID" + typeof id + typeof fid) 
        return await new Promise((resolve, reject) => {
            db_config_1.db.query("SELECT * FROM food_items WHERE id = ?", [fid], (err, results) => {
                if (err)
                    return reject(err);
                const rows = results;
                console.log(rows);
                resolve(rows[0]);
            });
        });
    }
    catch (err) {
        throw err;
    }
};
exports.getFoodById = getFoodById;
const createFood = async (food) => {
    try {
        const { name, price, category, description } = food;
        await new Promise((resolve, reject) => {
            db_config_1.db.query("INSERT INTO food_items (name, price, category, description) VALUES (?, ?, ?, ?)", [name, price, category, description], (err) => {
                if (err)
                    return reject(err);
                resolve(true);
            });
        });
    }
    catch (err) {
        throw err;
    }
};
exports.createFood = createFood;
const updateFood = async (id, food) => {
    try {
        const { name, price, category, description } = food;
        await new Promise((resolve, reject) => {
            db_config_1.db.query("UPDATE food_items SET name = ?, price = ?, category = ?, description = ? WHERE id = ?", [name, price, category, description, id], (err) => {
                if (err)
                    return reject(err);
                resolve(true);
            });
        });
    }
    catch (err) {
        throw err;
    }
};
exports.updateFood = updateFood;
const deleteFood = async (id) => {
    try {
        await new Promise((resolve, reject) => {
            console.log(id + "and" + "type of id =", typeof id);
            db_config_1.db.query("DELETE FROM food_items WHERE id = ?", [id], (err) => {
                if (err)
                    return reject(err);
                resolve(true);
            });
        });
    }
    catch (err) {
        throw err;
    }
};
exports.deleteFood = deleteFood;
//# sourceMappingURL=food.services.js.map