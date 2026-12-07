
import { Download } from "lucide-react"
import WindowControls from "../Components/WindowControls"
import WindowWrapper from "../Hoc/WindowWrapper"

const Resume = () => {
  return (
    <>
    <div id="window-header">
        <WindowControls target="resume"/>
        <h2>Abdul_Mannan_Resume.pdf</h2>

        <a href="/files/Abdul_Mannan_Resume.pdf" download className="cursor-pointer" title="Download resume">
        
        <Download className="icon" />
        </a>
    </div>
    <div className="">
        <img src="/images/Abdul_Mannan_Resume.jpg" className="w-full h-auto object-contain" alt="Abdul Mannan Resume" />
    </div>

    </>
  )
}

const ResumeWindow = WindowWrapper(Resume ,'resume')

export default ResumeWindow