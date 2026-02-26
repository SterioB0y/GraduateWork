import React, { useState } from 'react';
import navStyle from "../styles/navbar.module.css";
import ModalWindow from './ModalWindow';
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Navbar = ({ children, position, comp }) => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const route = useNavigate()

    const [openModal, setOpenModal] = useState("none")

    const enter = async () => {
        const response = await fetch(`http://localhost:8080/user/checkPerson?email=${email}&pass=${password}`)
        const data = await response.text()
        if (data.split(" ").length === 2) {
            const arr = data.split(" ")
            if (arr[1] === "DRIVER") {
                route(`/dr/${arr[0]}`)
            }
            else if (arr[1] === "MANAGER") {
                route(`/man/${arr[0]}`)
            }
            else if (arr[1] === "CLIENT") {
                route(`/cl/${arr[0]}`)
            }
            else if (arr[1] === "LOADER") {
                route(`/load/${arr[0]}`)
            }
            else if (arr[1] === "LOGISTICIAN") {
                route(`/log/${arr[0]}`)
            }
            else if (arr[1] === "ADMIN") {
                route(`/admin/${arr[0]}`)
            }
            else if (arr[1] === "MANAGER_PERSONAL") {
                route(`/sys/${arr[0]}`)
            }
        } else {
            toast.error('Почта или пароль введены не верно', {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light"
                });
        }

    }

    const closeModalWindow = (close) => {
        position("relative")
        setOpenModal(close)
    }

    function openModalWindow() {
        position("fixed")
        setOpenModal("block")
    }

    const addC = () =>{
        position("relative")
        setOpenModal("none")
        comp()
        
    }


    return (
        <div>
            <ToastContainer
                position="top-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <ModalWindow display={openModal} close={closeModalWindow} headerText={"Авторизация"} add={enter} nameButton={"Добавить"}>
                <div><input value={email} onChange={e => setEmail(e.target.value)} className={navStyle.inp} type="text" placeholder='Email...' /></div>
                <div><input value={password} onChange={e => setPassword(e.target.value)} className={navStyle.inp} type="password" placeholder='Пароль...' /></div>
                <div><button onClick={enter} className={navStyle.enterInComp}>Войти</button></div>
                <div><div className={navStyle.line}></div></div>
                <div style={{display:'flex', justifyContent:"center"}}><a className={navStyle.links} onClick={addC}>Стать частью компании</a></div>
            </ModalWindow>
            <div className={navStyle.placeNavbar}>
                <div className={navStyle.logo}>
                    LTG
                </div>
                <div className={navStyle.links}>
                    {children}
                </div>
                <div className={navStyle.enter}>
                    <button onClick={() => openModalWindow()} className={navStyle.buttonEnter}>Вход</button>
                </div>
            </div>
            <div className={navStyle.underNavbar}>
                
            </div>

        </div>
    );
}

export default Navbar;