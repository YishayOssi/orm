import { sequelize } from "./db.js"
import { DataTypes } from "sequelize"


const course = sequelize.define("courses", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    courseName: {
        type: DataTypes.STRING
    },
    teacherName: {
        type: DataTypes.STRING
    },
    active_is: {
        type: DataTypes.BOOLEAN,
        defaultValue: true 
    },
    age:{
       type: DataTypes.INTEGER 
    }
}, {
    tableName: "courses",
    timestamps: false
})

await course.sync()

export {course}

