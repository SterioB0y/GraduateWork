import React, { useState } from 'react';
import menustl from "../styles/menubarS.module.css"
import logout from "../assets/logout.png"
import { GrFormNext, GrFormPrevious } from "react-icons/gr";
import { useNavigate } from "react-router-dom";

const MenubarS = ({ imgArray, screens, giveId, imageName }) => {

    const [isActive, setIsActive] = useState(false)
    const route = useNavigate();

    const toggleIcons = () => {
        setIsActive(prevState => !prevState);
    };


    function click(id) {
        giveId(id)
    }

    return (
        <div >
            
            <div className={menustl.content} style={isActive ? { width: "80px" } : { width: "220px" }}>
                <div className={menustl.content_header}>
                    LTG
                </div>
                <div className={menustl.content_content}>
                    <div style={isActive ? { display: "none" } : { display: "block" }}>
                        {imgArray.map((image, index) => (
                            <div className={menustl.link} onClick={() => { click(screens[index]) }} key={index}>
                                <img src={image} style={{ width: "22px", margin: "0px 0px 0px 20px" }} alt="" /> <div style={{ margin: "0px 0px 0px 10px" }}>{imageName[index]}</div>
                            </div>
                        ))}
                    </div>
                    <div style={isActive ? { display: "block" } : { display: "none" }}>
                        {imgArray.map((image, index) => (
                            <div className={menustl.link} style={{ justifyContent: "center" }} onClick={() => { click(screens[index]) }} key={index}>
                                <img src={image} style={{ width: "28px", margin: "0px 20px 0px 20px" }} alt="" />
                            </div>
                        ))}
                    </div>
                </div>
                <div onClick={()=>route("/")} style={isActive ? {justifyContent:"center", padding:"0px"} : {justifyContent:"left"}} className={menustl.content_footer}>
                    <img src={logout} style={{ width: "22px" }} alt="" /> <div  style={isActive ? { display: "none" } : { display: "block", margin: "0px 0px 0px 10px" }}>Выйти</div>
                </div>
                <div onClick={toggleIcons} style={isActive ? {justifyContent:"center"} : {justifyContent:"end"}} className={menustl.content_collapse}>

                    {isActive ? <GrFormPrevious/> : <GrFormNext />}
                    
                </div>
            </div>
            <div className={menustl.invis} style={isActive ? { width: "80px" } : { width: "220px" }}>

            </div>
        </div>
    );
}

export default MenubarS;