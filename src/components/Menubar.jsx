import React, { useState } from 'react';
import menuimg from "../assets/menu.png"
import menub from "../styles/menubar.module.css"


const Menubar = ({imgArray, screens, giveId}) => {

    const [isActive, setIsActive] = useState(false)

    const toggleIcons = () => {
        setIsActive(prevState => !prevState);
    };

    function click(id){
        giveId(id)
        setIsActive(false)
    }

    return ( 
        <div>
            <div className={menub.menu_content}>
                <div className={menub.menu_icon} onClick={toggleIcons}>
                    <img className={menub.menu} src={menuimg} alt="" />
                </div>
                {imgArray.map((image, index) => (
                    <div onClick={()=>{click(screens[index])}} key={index} style={isActive ? {transform: "translateY(0px)", transition: "transform 1s ease-in-out", zIndex: "4"} : {transform: `translateY(${-(index+1)*55}px)`, transition: "transform 1s ease-in-out", zIndex: "4"}} >
                        <img className={menub.image} src={image} alt="" />
                    </div>
                ))}
            </div>
        </div>
     );
}
 
export default Menubar;