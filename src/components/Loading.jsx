import './Loading.css'
function Loading()
{
    return(
        <div className='flex flex-col items-center space-y-2 '>
            <div className="spinner "></div>
            <p className='text-lg text-slate-950 font-semibold'>Loading....</p>
        </div>
    )
}
export default Loading