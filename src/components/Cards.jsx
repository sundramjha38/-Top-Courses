import Card from "./Card";
import {  useState } from 'react'

function Cards({courses , category})
{
    const [likedCourses, setLikedCourses] = useState([]);
    function getCourses(){
        if(category==="All")
        {
            let allCourses=[];
        Object.values(courses).forEach(function(courseCategory){
            courseCategory.forEach(function(coursedata){
                allCourses.push(coursedata);
            })
        })
        return allCourses;
        }

        else{
            // only specific category courses
            return courses[category];
        }
    }

   return(
    <div className="flex flex-wrap justify-center gap-8 px-4 py-8 ">
        {
            getCourses().map(function(course){
                return(
                    <Card key={course.id} course={course} likedCourses={likedCourses} setLikedCourses={setLikedCourses}></Card>
                )
            })
        }
    </div>
   )
}


export default Cards;