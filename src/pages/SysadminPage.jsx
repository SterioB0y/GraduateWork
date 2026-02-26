import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import sysadmstyle from "../styles/sysadminpage.module.css"
import titlestl from "../styles/title.module.css"
import modalstl from "../styles/formodal.module.css"
import profilestl from "../styles/profile.module.css"
import { useParams } from 'react-router-dom';

import requestimg from "../assets/requestS.png"
import profileimg from "../assets/profileS.png"
import usersimg from "../assets/usersS.png"
// import filterimg from "../assets/filter.png"

import qeu from "../assets/question.png"
import helpstl from "../styles/help.module.css"

import Menubar from '../components/Menubar';
import newPers from "../assets/inkognito.jpg"
import MenubarS from '../components/MenubarS';

const SysadminPage = () => {

    const [imageArray, setImageArray] = useState([profileimg, requestimg, usersimg])
    const [screen, setScreen] = useState(["profile", "request", "users"])
    const [nameImg, setNameImg] = useState(["Профиль", "Новые пользователи", "Все пользователи"])

    const [newUsers, setNewUsers] = useState([])
    const [users, setUsers] = useState([])
    const [user, setUser] = useState({})

    const [displ, setDispl] = useState("none")
    const [displ2, setDispl2] = useState("none")
    const [displ3, setDispl3] = useState("none")
    const [updates, setUpdates] = useState(0)

    const { id } = useParams()

    useEffect(() => {
        const fun = async () => {
            const response = await fetch("http://localhost:8080/addPerson/getAll")
            const data = await response.json()
            setNewUsers(data)

            const response2 = await fetch("http://localhost:8080/user/getAll")
            const data2 = await response2.json()
            setUsers(data2)

            const response3 = await fetch(`http://localhost:8080/user/getPerson/${id}`)
            const data3 = await response3.json()
            setUser(data3)
        }
        fun()
    }, [])

    useEffect(() => {
        const fun = async () => {
            const response = await fetch("http://localhost:8080/addPerson/getAll")
            const data = await response.json()
            setNewUsers(data)

            const response2 = await fetch("http://localhost:8080/user/getAll")
            const data2 = await response2.json()
            setUsers(data2)

            const response3 = await fetch(`http://localhost:8080/user/getPerson/${id}`)
            const data3 = await response3.json()
            setUser(data3)
        }
        fun()
    }, [updates])

    useEffect(() => { }, [newUsers])

    const takeId = (id) => {
        for (let i = 0; i < screen.length; i++) {
            if (screen[i] !== "exit") {
                document.getElementById(`${screen[i]}`).style.display = "none"
            }
        }
        if (id !== "exit") {
            document.getElementById(`${id}`).style.display = "flex"
        }
        else {
        }
    }

    const addInComp = async (user) => {
        const newRequest = {
            name: user.name,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role
        }

        await fetch("http://localhost:8080/user/savePerson", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newRequest)
        })
        toast.success('Добавлен', {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        })
        await fetch(`http://localhost:8080/addPerson/delete?id=${user.id}`, {
            method: 'DELETE'
        })
        const u = updates + 1
        setUpdates(u)
    }

    const deletePerson = async (id) => {
        await fetch(`http://localhost:8080/addPerson/delete?id=${id}`, {
            method: 'DELETE'
        })
        const u = updates + 1
        setUpdates(u)
    }

    const [pass, setPass] = useState("")
    const [repPass, setRepPass] = useState("")

    const changePass = async () => {
        const response = await fetch(`http://localhost:8080/user/checkPerson?email=${user.email}&pass=${pass}`)
        const data = await response.text()
        if (data == "Badpassword") {
            toast.error('Не верный пароль', {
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
        else {
            const newReq = {
                id: id,
                password: repPass
            }
            const response2 = await fetch("http://localhost:8080/user/updatePass", {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newReq),
            })
            toast.success('Пароль измене', {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            })
            const u = updates + 1
            setUpdates(u)
        }
    }



    return (
        <div style={{ display: "flex", flexDirection: "row" }}>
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
            <div className={helpstl.hel} style={{ display: displ }}>Профиль, где можно просмотреть свои данные и изменить пароль</div>
            <div className={helpstl.hel} style={{ display: displ2 }}>Пользователи, которых нужно добавить в систему</div>
            <div className={helpstl.hel} style={{ display: displ3 }}>Все пользователи, которые есть в системе</div>

            <MenubarS imgArray={imageArray} screens={screen} giveId={takeId} imageName={nameImg} />
            {/* <Menubar imgArray={imageArray} screens={screen} giveId={takeId} /> */}
            <div className={sysadmstyle.profile} id='profile'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Профиль
                    </div>
                    <div onMouseEnter={() => setDispl("block")} onMouseLeave={() => setDispl("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                </div>
                <div className={profilestl.profile_block}>
                    <div className={profilestl.textForProf}>Название компании <input value={user.name} className={profilestl.profInp} type="text" readOnly /></div>
                    <div className={profilestl.textForProf}>Email <input value={user.email} className={profilestl.profInp} type="text" readOnly /></div>
                    <div className={profilestl.textForProf}>Телефон <input value={user.phoneNumber} className={profilestl.profInp} type="text" readOnly /></div>
                    <div className={profilestl.textForProf}>Старый пароль &emsp;<input value={pass} onChange={e => setPass(e.target.value)} className={profilestl.profInp} type="password" name="" id="" /></div>
                    <div className={profilestl.textForProf}>Новый пароль <input value={repPass} onChange={e => setRepPass(e.target.value)} className={profilestl.profInp} type="password" name="" id="" /></div>
                    <button className={profilestl.changePassword} onClick={() => changePass()}>Изменить</button>
                </div>
            </div>
            <div className={sysadmstyle.request} id='request'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Добавить человека в компанию
                    </div>
                    <div onMouseEnter={() => setDispl2("block")} onMouseLeave={() => setDispl2("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                </div>
                <div className={sysadmstyle.addNewPerson}>

                    {newUsers.map(users => (
                        <div className={sysadmstyle.newPerson}>
                            <div className={sysadmstyle.newPerson_header}>
                                <img src={newPers} alt="" style={{ width: "100px" }} />
                            </div>
                            <div className={sysadmstyle.newPerson_content}>
                                <div><b>ФИО/Компания:</b> {users.name}</div>
                                <div><b>Телефон:</b> {users.phoneNumber}</div>
                                <div><b>Почта:</b> {users.email}</div>
                                <div><b>Роль:</b> {users.role}</div>
                                <div><b>Коментарий:</b> {users.comment}</div>
                            </div>
                            <div className={sysadmstyle.newPerson_footer}>
                                <button onClick={() => addInComp(users)} className={sysadmstyle.addPerson}>Добавить</button>
                                <button onClick={() => deletePerson(users.id)} className={sysadmstyle.deletePerson}>Удалить</button>
                            </div>
                        </div>
                    ))}



                </div>
            </div>
            <div className={sysadmstyle.users} id='users'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Все пользователи
                    </div>
                    <div onMouseEnter={() => setDispl3("block")} onMouseLeave={() => setDispl3("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>
                </div>
                <div className={sysadmstyle.addNewPerson}>
                    {users.map(user => (
                        <div className={sysadmstyle.newPerson}>
                            <div className={sysadmstyle.newPerson_header}>
                                <img src={newPers} alt="" style={{ width: "100px" }} />
                            </div>
                            <div className={sysadmstyle.newPerson_content}>
                                <div><b>ФИО/Компания:</b> {user.name}</div>
                                <div><b>Телефон:</b> {user.phoneNumber}</div>
                                <div><b>Почта:</b> {user.email}</div>
                                <div><b>Роль:</b> {user.role}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default SysadminPage;