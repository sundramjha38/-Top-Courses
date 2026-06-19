function Filter({filterData , category, setCategory})
{ 
    function filterHandler(title)
    {
        setCategory(title);
    }
    return(
        <div className="w-11/12 flex flex-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center">
            {
                filterData.map(
                function(data) {  
                    return (
                        <button key={data.id} onClick={function(event) { filterHandler(data.title)}} className={`bg-slate-800 cursor-pointer text-slate-100 px-4 py-2 rounded-md hover:bg-slate-700 transition duration-200 border font-medium ${data.title === category ? 'border-white' : 'border-slate-600 hover:border-slate-500'}`}>
                            {data.title}
                        </button>
                    )
                }
            
             )

            }
        </div>
    )
}

export default Filter;