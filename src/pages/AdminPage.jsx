import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import sysadmstyle from "../styles/sysadminpage.module.css"
import mangstyle from "../styles/managerpage.module.css"
import titlestl from "../styles/title.module.css"
import modalstl from "../styles/formodal.module.css"
import profilestl from "../styles/profile.module.css"
import { useParams } from 'react-router-dom';

import requestimg from "../assets/requestS.png"
import profileimg from "../assets/profileS.png"
import usersimg from "../assets/usersS.png"
import carparkimg from "../assets/carParkS.png"
import truckimg from "../assets/truckS.png"
import truck2img from "../assets/truckS2.png"
import truck3img from "../assets/truckS3.png"
// import filterimg from "../assets/filter.png"

import qeu from "../assets/question.png"
import helpstl from "../styles/help.module.css"

import Menubar from '../components/Menubar';
import newPers from "../assets/inkognito.jpg"
import MenubarS from '../components/MenubarS';
import ModalWindow from '../components/ModalWindow';

const AdminPage = () => {

    const [imageArray, setImageArray] = useState([profileimg, requestimg, usersimg, carparkimg])
    const [screen, setScreen] = useState(["profile", "request", "users", "carpark"])
    const [nameImg, setNameImg] = useState(["Профиль", "Новые пользователи", "Все пользователи", "Автопарк"])

    const [newUsers, setNewUsers] = useState([])
    const [users, setUsers] = useState([])
    const [user, setUser] = useState({})

    const [displ, setDispl] = useState("none")
    const [displ2, setDispl2] = useState("none")
    const [displ3, setDispl3] = useState("none")
    const [displ4, setDispl4] = useState("none")
    const [updates, setUpdates] = useState(0)

    const [car, setCar] = useState([])
    const [nameCar, setNameCar] = useState("")
    const [numCar, setNumCar] = useState("")
    const [liftCar, setLiftCar] = useState()
    const [typeCar, setTypeCar] = useState("Рефрижератор")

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

            const response4 = await fetch("http://localhost:8080/car/getAllCar")
            const data4 = await response4.json()
            setCar(data4)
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

            const response4 = await fetch("http://localhost:8080/car/getAllCar")
            const data4 = await response4.json()
            setCar(data4)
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

    //начало модалки
    const [openModal, setOpenModal] = useState("none")
    const [openModal2, setOpenModal2] = useState("none")

    const enter = () => {
        setOpenModal("none")
        setOpenModal2("none")
        setPosition("relative")
    }

    const closeModalWindow = (close) => {
        setOpenModal(close)
        setOpenModal2(close)
        setPosition("relative")
    }

    function openModalWindow(id) {
        if (id === "1") {
            setOpenModal("block")
        }
        else if (id === "2") {
            setOpenModal2("block")

        }
    }
    //конец модалки

    const addCar = async () => {
        if (nameCar.length !== 0 && numCar.length !== 0 && liftCar > 0) {
            const newReq = {
                brandCar: nameCar,
                numberCar: numCar,
                type: typeCar,
                liftingCapacity: liftCar,
                useNow: null,
                state: "Целая"
            }
            await fetch("http://localhost:8080/car/saveCar", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newReq),
            })
            setOpenModal("none")
            setNameCar("")
            setNumCar("")
            setLiftCar(0)
            const u = updates + 1
            setUpdates(u)
        } else {
            toast.error('Не все поля заполнены или заполнены не правильно', {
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

    const deleteCar = async (id) => {
        await fetch(`http://localhost:8080/car/deleteCar/${id}`, {
            method: 'DELETE'
        })
            .then(res => res.text())
            .then(data => toast.success('Машина удалена', {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            }))
            .catch(console.error())
        const u = updates + 1
        setUpdates(u)

    }

    const [pass, setPass] = useState("")
    const [repPass, setRepPass] = useState("")
    const [position, setPosition] = useState("relative")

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

    const [userId, setUserId] = useState()
    const [userRole, setUserRole] = useState()

    const changeRole = async (id, role) => {
        openModalWindow("2")
        setUserId(id)
        setUserRole(role)
        setPosition("fixed")

    }

    const newRole = async () => {
        const newReq = {
            id: userId,
            role: userRole
        }
        const response2 = await fetch("http://localhost:8080/user/updateRole", {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newReq),
        })
        toast.success('Роль изменена', {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        })

        setOpenModal2("none")
        setPosition("relative")
        const u = updates + 1
        setUpdates(u)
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
            <div className={helpstl.hel} style={{ display: displ4 }}>Автопарк, в который добавляется машина и их характеристики</div>
            <div className={helpstl.hel} style={{ display: displ2 }}>Пользователи, которых нужно добавить в систему</div>
            <div className={helpstl.hel} style={{ display: displ3 }}>Все пользователи, которые есть в системе</div>
            <ModalWindow display={openModal} close={closeModalWindow} headerText={"Добавить грузовик"} add={enter} nameButton={"Добавить"}>
                <div><input value={nameCar} onChange={e => setNameCar(e.target.value)} className={modalstl.input} type="text" placeholder='Марка машины...' /></div>
                <div><input value={numCar} onChange={e => setNumCar(e.target.value)} className={modalstl.input} type="text" placeholder='Номер машины...' /></div>
                <div><input value={liftCar} onChange={e => setLiftCar(e.target.value)} className={modalstl.input} type="number" placeholder='Грузоподъемность машины, т.' /></div>
                <div><select value={typeCar} onChange={e => setTypeCar(e.target.value)} className={modalstl.select}>
                    <option value="Рефрижератор">Рефрижератор</option>
                    <option value="С открытым кузовом">С открытым кузовом</option>
                    <option value="С закрытым кузовом">С закрытым кузовом</option>
                </select></div>
                <div><button onClick={addCar} className={modalstl.button}>Добавить</button></div>
            </ModalWindow>
            <ModalWindow display={openModal2} close={closeModalWindow} headerText={"Добавить грузовик"} add={enter} nameButton={"Добавить"}>
                <div>
                    <select value={userRole} onChange={e => setUserRole(e.target.value)} className={modalstl.select}>
                        <option value="DRIVER">Водитель</option>
                        <option value="LOADER">Грузчик</option>
                        <option value="LOGISTICIAN">Логист</option>
                        <option value="MANAGER">Менеджер</option>
                        <option value="CLIENT">Клиент</option>
                        <option value="ADMIN">Админ</option>
                        <option value="MANAGER_PERSONAL">Менеджер по персоналу</option>
                    </select>
                </div>
                <div><button onClick={newRole} className={modalstl.button}>Изменить</button></div>
            </ModalWindow>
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

                    {newUsers.map(user => (
                        <div className={sysadmstyle.newPerson}>
                            <div className={sysadmstyle.newPerson_header}>
                                <img src={newPers} alt="" style={{ width: "100px" }} />
                            </div>
                            <div className={sysadmstyle.newPerson_content}>
                                <div><b>ФИО/Компания:</b> {user.name}</div>
                                <div><b>Телефон:</b> {user.phoneNumber}</div>
                                <div><b>Почта:</b> {user.email}</div>
                                <div><b>Роль:</b> {user.role}</div>
                                <div><b>Коментарий:</b> {user.comment}</div>
                            </div>
                            <div className={sysadmstyle.newPerson_footer}>
                                <button onClick={() => addInComp(user)} className={sysadmstyle.addPerson}>Добавить</button>
                                <button onClick={() => deletePerson(user.id)} className={sysadmstyle.deletePerson}>Удалить</button>
                            </div>
                        </div>
                    ))}



                </div>
            </div>
            <div style={{position: position}} className={sysadmstyle.users} id='users'>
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
                            <div className={sysadmstyle.newPerson_footer}>
                                {user.role === "CLIENT" ? "" : <div><button onClick={() => changeRole(user.id, user.role)} className={sysadmstyle.addPerson}>Изменить роль</button></div>}

                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className={mangstyle.carpark} id='carpark'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Автопарк
                    </div>
                    <div className={titlestl.other}>
                        <button className={titlestl.button} onClick={() => openModalWindow("1")}>
                            + Добавить машину
                        </button>
                        <div onMouseEnter={() => setDispl4("block")} onMouseLeave={() => setDispl4("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                    </div>
                </div>
                <div className={mangstyle.allCars}>
                    {car.map(c => (
                        <div className={mangstyle.car}>
                            <div className={mangstyle.car_header}>
                                <img src={c.type === "Рефрижератор" ? truckimg : c.type === "С открытым кузовом" ? truck3img : truck2img} style={{ width: "100px" }} alt="" />
                            </div>
                            <div className={mangstyle.car_content}>
                                <div><b>Марка машины:</b> {c.brandCar}</div>
                                <div><b>Номер машины:</b> {c.numberCar}</div>
                                <div><b>Тип машины:</b> {c.type}</div>
                                <div><b>Грузоподъемность машины:</b> {c.liftingCapacity}</div>
                                <div><b>Кто сейчас использует её:</b> {c.useNow !== null ? c.useNow.name : "Свободна"}</div>
                                <div><b>Состаяние машины:</b> {c.state}</div>
                            </div>
                            <div className={mangstyle.car_footer}>
                                <button onClick={() => deleteCar(c.id)} className={mangstyle.deleteCar}>Удалить</button>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default AdminPage;