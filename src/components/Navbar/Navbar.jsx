import Button from "../Button/Button";

const Navbar = () => {
    const buttons = [
        { id: "1", name: "Menu"},
        { id: "2", name: "Aarjaw Adhikari" },
        { id: "3", name: "Project" },
    ];

    return (
        <div className="h-[5vh] w-full flex justify-between items-center">
            {buttons.map((btn) => (
                <Button key={btn.id} {...btn} />
            ))}
        </div>
    );
};

export default Navbar;
