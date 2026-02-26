import React from 'react';
import modalstl from "../styles/modalwindow.module.css"

const ModalWindow = ({children, display, close, headerText, add, nameButton, zInd, pos}) => {

    function closeWindow(){
        close("none")
    }

    function addRequestToBD(){
        add()
    }

    return ( 
        <div style={{display:display, zIndex:zInd}}>
            <div className={modalstl.centering}>
                <div className={modalstl.modal_window_container}>
                    <div className={modalstl.modal_window_header}>{headerText}</div>
                    <div className={modalstl.modal_window_content}>{children}</div>
                    
                </div>
            <div className={modalstl.black_area} onClick={()=>closeWindow()}></div>
            </div>
        </div>
     );
}
 
export default ModalWindow;