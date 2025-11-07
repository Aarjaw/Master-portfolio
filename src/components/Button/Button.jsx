import { IoMenuOutline } from "react-icons/io5";

const Button = ({ id, name }) => {
    const isMenu = id === "1";
    const isMiddle = id === "2";

    const baseStyle =
        "relative overflow-hidden group cursor-pointer px-8 py-3 text-black text-sm transition-transform duration-300";
    const shapeStyle = isMenu
        ? "rounded-br-2xl"
        : id === "3"
            ? "rounded-bl-2xl"
            : "";
    const bgStyle = !isMiddle ? "bg-[#E0FF98] shadow-lg" : "";

    const content = (
        <span className="flex items-center justify-center gap-0.5">
            {isMenu && <IoMenuOutline />}
            {name}
        </span>
    );

    return (
        <div className="flex items-center justify-center">
            <button className={`${baseStyle} ${bgStyle} ${shapeStyle}`}>
                <span className="block transition-all duration-500 ease-in-out group-hover:-translate-y-full group-hover:opacity-0">
                    {content}
                </span>
                <span className="absolute inset-0 flex items-center justify-center translate-y-full opacity-0 transition-all duration-500 ease-in-out group-hover:translate-y-0 group-hover:opacity-100">
                    {content}
                </span>
            </button>
        </div>
    );
};

export default Button;
