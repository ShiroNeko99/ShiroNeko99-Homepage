import { HiArrowLeft } from "react-icons/hi";
import { Link } from "react-router-dom";

function Archive() {
  
  return (
    <div className="flex h-screen items-center justify-center">
      <Link to="/" className="absolute left-10 top-10">
      <button className="text-[16px] text-white/60 hover:text-primary cursor-pointer transition-all duration-500 font-libertinus-seif flex items-center gap-2"><HiArrowLeft /> Go Back</button>
      </Link>
      <h1 className="text-5xl font-libertinus-seif text-white/40 tracking-widest">Nothing Here.</h1>
    </div>
  )
}

export default Archive;