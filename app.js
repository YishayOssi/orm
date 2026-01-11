import { course } from "./Courses.js"

const res = await course.create({courseName: "English", teacherName: "yishay ossi", active_is: false})
// הדפסה נקייה יותר
console.log(res.toJSON())

