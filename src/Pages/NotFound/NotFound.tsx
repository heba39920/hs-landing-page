import { useNavigate } from "react-router-dom"
import { notfound } from "../../assets/Images"


const NotFound = () => {
    const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 bg-[#121212] text-white">
      <img src={notfound} alt="not found image" className="w-120 h-120" />
      <p className="capitalize">oops..., this page is not found, please try again later!</p>
      <button className="btn btn1 uppercase" onClick={()=> navigate("/home")}> Back To home</button>
    </div>
  )
}

export default NotFound
