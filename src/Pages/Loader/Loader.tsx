import { PacmanLoader } from "react-spinners"


const Loader = ({loading}:{loading:boolean}) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#121212]">
      <PacmanLoader loading={loading} color="var(--white)" size={50}/>
    </div>
  )
}

export default Loader
