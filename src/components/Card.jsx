import { useState } from 'react'
import { toast } from 'react-toastify';
import { FcLike ,FcDislike} from "react-icons/fc";

function Card({course, likedCourses, setLikedCourses  }) {

    function clickHandler(){
        if(likedCourses.includes(course.id))
        {
            // remove it from liked courses 
            setLikedCourses(function(prev){
                return prev.filter(function(id){
                    return id!==course.id;
                })
            })
            toast.warning("Like removed");
        }
        else{
            // add it to liked courses
            setLikedCourses(function(prev){
                return [...prev, course.id];
            })
            toast.success("Liked successfully");
        }
    }

  return (
    <div className="w-[300px] overflow-hidden rounded-[24px] border border-white/10 bg-slate-900 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.75)]">
      <div className="relative h-[190px] overflow-hidden bg-slate-950">
        <img
          src={course.image.url}
          alt={course.title}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      <div className="absolute bottom-3 right-2 w-[40px] h-[40px] rounded-full flex items-center justify-center transition duration-300 cursor-pointer ">
        <button onClick={clickHandler} className='cursor-pointer'>
            {
                likedCourses.includes(course.id) ? (<FcLike />) : (<FcDislike />
)
            }
         </button>
      </div>
      </div>

      <div className="space-y-4 p-6">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-white">{course.title}</h2>
          <p className="text-sm leading-6 text-slate-300 line-clamp-3">
            {course.description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Card 