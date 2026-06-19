import { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { apiUrl,filterData } from './components/data';
import Navbar from './components/Navbar';
import Filter from './components/Filter';
import Cards from  './components/Cards';
import Loading from './components/Loading';
function App() {

  const [courses , setCourses]=useState(null);
  const [isLoading , setIsLoading]=useState(true);
  const [category , setCategory]=useState(filterData[0].title );
    async function fetchData() {
      setIsLoading(true);
      try{
        const res=await fetch(apiUrl);
        const output=await res.json();

        // save data into a varaible
        setCourses(output.data);
      }
      catch(error)
      {
        toast .error("something went wrong ");
      }
      setIsLoading(false);
  }

  // now need to call this fucntion 
  useEffect(
    function()
    {
      fetchData();
    }
  ,[])

  return(
    <div className='flex flex-col min-h-screen bg-slate-950 text-slate-100 '>
      <div>
        <Navbar/>
      </div>
     <div>
       <Filter filterData={filterData} category={category} setCategory={setCategory} />
     </div>
      <div className='w-11/12 max-w-[1200px] mx-auto mb-5 bg-slate-900 rounded-2xl shadow-2xl shadow-slate-950/50 border border-slate-800 min-h-[100vh] overflow-y-hidden'>
        <div className='flex min-h-full flex-col justify-center '>
          {
            isLoading ? (<Loading></Loading>) : (<Cards courses={courses} category={category} />)
          }
        </div>
      </div>
    </div>
  )
}
   
export default App
