

const Team = ({img}:{img:string}) => {
  return (
  <div className="py-[44px] px-[48.75px] border border-[#1F1F1F] col-span-1 flex justify-center items-center">
        <img src={img} alt="Team Logo" />
      </div>
  )
}

export default Team
