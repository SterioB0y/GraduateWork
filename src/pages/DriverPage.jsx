import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

import drvstyle from "../styles/driverpage.module.css"
import titlestl from "../styles/title.module.css"
import modalstl from "../styles/formodal.module.css"
import profilestl from "../styles/profile.module.css"

import taskimg from "../assets/taskS.png"
import profileimg from "../assets/profileS.png"
import truckimg from "../assets/truckS.png"
import filterimg from "../assets/filter.png"

import Menubar from '../components/Menubar';
import MenubarS from '../components/MenubarS';
import Calendar from '../components/Calendar';
import ModalWindow from '../components/ModalWindow';

import qeu from "../assets/question.png"
import helpstl from "../styles/help.module.css"

const DriverPage = () => {

    const [imageArray, setImageArray] = useState([profileimg, taskimg, truckimg])
    const [screen, setScreen] = useState(["profile", "task", "truck"])
    const [nameImg, setNameImg] = useState(["Профиль", "Заказы", "Все заказы"])
    const [user, setUser] = useState({
        role: "DRIVER"
    })

    const [zakaz, setZakaz] = useState([])

    const [displ, setDispl] = useState("none")
    const [displ2, setDispl2] = useState("none")
    const [displ3, setDispl3] = useState("none")

    const [inRoute, setinRoute] = useState("Отправка в пункт назначение")
    const [cargo, setCargo] = useState("Нормальное")
    const [updates, setUpdates] = useState(0)

    const [req, setReq] = useState([])
    const [sum, setSum] = useState(0)

    const { id } = useParams()

    useEffect(() => {
        const fun = async () => {
            const response = await fetch(`http://localhost:8080/user/getPerson/${id}`)
            const data = await response.json()
            setUser(data)

            const response2 = await fetch(`http://localhost:8080/takenTask/getTaskByUser/${id}`)
            const data2 = await response2.json()
            setZakaz(data2)
        }
        fun()
    }, [])

    useEffect(() => {
        const fun = async () => {
            const response = await fetch(`http://localhost:8080/user/getPerson/${id}`)
            const data = await response.json()
            setUser(data)

            const response2 = await fetch(`http://localhost:8080/takenTask/getTaskByUser/${id}`)
            const data2 = await response2.json()
            setZakaz(data2)
        }
        fun()
    }, [updates])


    //начало модалки
    const [openModal, setOpenModal] = useState("none")
    const [openModal2, setOpenModal2] = useState("none")
    const [openModal3, setOpenModal3] = useState("none")

    const enter = () => {
        setOpenModal("none")
        setOpenModal2("none")
        setOpenModal3("none")
    }

    const closeModalWindow = (close) => {
        setOpenModal(close)
        setOpenModal2(close)
        setOpenModal3(close)
    }

    function openModalWindow(id) {
        if (id === "1") {
            setOpenModal("block")
        }
        else if (id === "2") {
            setOpenModal2("block")
        }
        else if (id === "3") {
            setOpenModal3("block")
        }
    }
    //конец модалки

    const openDetails = async (id) => {
        const response = await fetch(`http://localhost:8080/pfo/getProducts/${id}`)
        const data = await response.json();
        setReq(data)
        let s = 0
        for (let i = 0; i < data.length; i++) {
            s += data[i].price
        }
        setSum(s)
        openModalWindow("3")
    }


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

    const [idTaken, setIdTaken] = useState({})

    const updateState = async () => {
        const newReq = {
            id: idTaken.id,
            state: inRoute + ", Груз: " + cargo
        }

        await fetch("http://localhost:8080/takenTask/updateState", {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newReq),
        })

        const newReq2 = {
            id: idTaken.task.order.id,
            state: inRoute + ", Груз: " + cargo
        }

        await fetch("http://localhost:8080/order/updateOrderState", {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newReq2),
        })
        const u = updates + 1
        setUpdates(u)
        setOpenModal("none")
    }

    const chamgeState = async (id) => {
        setIdTaken(id)
        openModalWindow("1")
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

    const opa = async ()=>{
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
            <div className={helpstl.hel} style={{ display: displ2 }}>Календарь для взятия заказов</div>
            <div className={helpstl.hel} style={{ display: displ3 }}>Закрытые заказы, которые были доставлены</div>
            <ModalWindow display={openModal} close={closeModalWindow} headerText={"Закрыть заказ"} add={enter} nameButton={"Добавить"}>
                <div>
                    <select value={inRoute} onChange={e => setinRoute(e.target.value)} className={modalstl.select}>
                        <option value="Отправка в пункт назначение">Отправка в пункт назначение</option>
                        <option value="Прибытие в пункт назначения">Прибытие в пункт назначения</option>
                    </select>
                </div>
                <div className={modalstl.text}><b>Состаяние груза</b></div>
                <div>
                    <select value={cargo} onChange={e => setCargo(e.target.value)} className={modalstl.select}>
                        <option value="Нормальное">Нормальное</option>
                        <option value="Украден">Украден</option>
                        <option value="Повреждено">Повреждено</option>
                    </select>
                </div>
                <div><button onClick={() => updateState()} className={modalstl.button}>Изменить</button></div>
            </ModalWindow>
            <ModalWindow display={openModal3} close={closeModalWindow} headerText={"Груз"} add={enter} nameButton={"Добавить"}>
                <div>
                    <table className={modalstl.table}>
                        <thead>
                            <tr>
                                <th className={modalstl.th} style={{ width: "200px" }}>
                                    Продукт
                                </th>
                                <th className={modalstl.th}>
                                    Кол-во продукции
                                </th>
                                <th className={modalstl.th} style={{ width: "130px" }}>
                                    Упаковка
                                </th>
                                <th className={modalstl.th}>
                                    Объем, м<sup>3</sup>
                                </th>
                                <th className={modalstl.th}>
                                    Количество
                                </th>
                                <th className={modalstl.th}>
                                    Цена
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {req.map((r, index) => (
                                <tr>
                                    <td className={modalstl.th}>
                                        <div style={{ margin: "0px 0px 0px 3px" }}>{r.product.name}</div>
                                    </td>
                                    <td className={modalstl.th}>
                                        <div style={{ textAlign: "right", margin: "0px 3px 0px 0px" }}>{r.weight} {r.product.units}</div>
                                    </td>
                                    <td className={modalstl.th}>
                                        <div style={{ margin: "0px 0px 0px 3px" }}>{r.pack}</div>
                                    </td>
                                    <td className={modalstl.th}>
                                        <div style={{ textAlign: "right", margin: "0px 3px 0px 0px" }}>{r.volume}</div>
                                    </td>
                                    <td className={modalstl.th}>
                                        <div style={{ textAlign: "right", margin: "0px 3px 0px 0px" }}>{r.amount}</div>
                                    </td>
                                    <td className={modalstl.th}>
                                        <div style={{ textAlign: "right", margin: "0px 3px 0px 0px" }}>{r.price}</div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className={modalstl.text} style={{ display: "flex", justifyContent: "space-between" }}> <div> Итог:</div> <div>{sum}</div></div>
            </ModalWindow>
            <MenubarS imgArray={imageArray} screens={screen} giveId={takeId} imageName={nameImg} />
            {/* <Menubar imgArray={imageArray} screens={screen} giveId={takeId} /> */}
            <div className={drvstyle.profile} id='profile'>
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
            <div className={drvstyle.task} id='task'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Заказы
                    </div>
                    <div onMouseEnter={() => setDispl2("block")} onMouseLeave={() => setDispl2("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                </div>
                <div>
                    <Calendar upd={opa}  uId={id} role={user.role} />
                </div>
            </div>
            <div className={drvstyle.truck} id='truck'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        <div>Все заказы</div>
                    </div>
                    <div className={titlestl.other}>
                        <div onMouseEnter={() => setDispl3("block")} onMouseLeave={() => setDispl3("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>
                    </div>
                </div>
                <div className={drvstyle.newOrders}>
                    {zakaz.map(z => (
                        <div className={drvstyle.order}>
                            <div className={drvstyle.order_header}>
                                <b>Заказ</b> № {z.task.order.id}
                            </div>
                            <div className={drvstyle.order_content}>
                                <div><b>Маршрут:</b> {z.task.route.fromPlace} --- {z.task.route.beforePlace}</div>
                                <div style={{ display: "flex", flexDirection: "row" }}><b>Груз:&nbsp;</b> <div onClick={() => openDetails(z.task.order.id)} className={modalstl.moreDet}> Подробнее</div></div>
                                <div><b>Состояние перевозки: </b>{z.state}</div>
                                <div><button onClick={() => chamgeState(z)} className={drvstyle.accept}>Изменить состояние перевозки</button></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default DriverPage;