import { addToast } from "@heroui/toast";
import { Tooltip } from "@heroui/tooltip";
import { IoLogoGithub, IoLogoLinkedin, IoIdCardOutline } from "react-icons/io5";
import { MdContactMail } from "react-icons/md";

export default function Stats() {
    const handleCopyMail = () => {
        navigator.clipboard.writeText("thibault.bienvenu.pro@gmail.com");
        addToast({
            title: "Email copied to clipboard",
            description: "Email copied to clipboard successfully!",
            color: "success",
            radius: "lg",
        })
    }
    return (
        <div className="flex flex-col gap-7 text-success-">

            <a href="https://github.com/tibolt-31" target="_blank"><IoLogoGithub className="w-14 h-14 hover:cursor-pointer hover:scale-120 transition-all" /> </a>
            <IoLogoLinkedin href="https://www.linkedin.com/in/thibault-bienvenu" target="_blank" className="w-14 h-14 hover:cursor-pointer hover:scale-120 transition-all" />
            <Tooltip content="Copy email to clipboard">
                <MdContactMail onClick={handleCopyMail} className="w-14 h-14 hover:cursor-pointer hover:scale-120 transition-all" />
            </Tooltip>

        </div>
    );
}
