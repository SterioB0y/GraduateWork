import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

import mangstyle from "../styles/managerpage.module.css"
import titlestl from "../styles/title.module.css"
import modalstl from "../styles/formodal.module.css"
import profilestl from "../styles/profile.module.css"

import taskimg from "../assets/taskS.png"
import profileimg from "../assets/profileS.png"
import transportationimg from "../assets/allTransportationS.png"
import carparkimg from "../assets/carParkS.png"
import truckimg from "../assets/truckS.png"
import truck2img from "../assets/truckS2.png"
import truck3img from "../assets/truckS3.png"

import qeu from "../assets/question.png"
import helpstl from "../styles/help.module.css"


// import filterimg from "../assets/filter.png"
import MenubarS from '../components/MenubarS';
import ModalWindow from '../components/ModalWindow';

const ManagerPage = () => {

    const [imageArray, setImageArray] = useState([profileimg, carparkimg, taskimg, transportationimg])
    const [screen, setScreen] = useState(["profile", "carpark", "task", "transportation"])
    const [nameImg, setNameImg] = useState(["Профиль", "Автопарк", "Заказы", "Все заказы"])
    const [num, setNum] = useState(0)
    const [updates, setUpdates] = useState(0)
    const [vis, setVis] = useState("flex")

    const [car, setCar] = useState([])
    const [nameCar, setNameCar] = useState("")
    const [numCar, setNumCar] = useState("")
    const [liftCar, setLiftCar] = useState()
    const [typeCar, setTypeCar] = useState("Рефрижератор")

    const [order, setOrder] = useState([])
    const [orderForTask, setOrderForTask] = useState([])
    const [place, setPlace] = useState([])
    const [placeForTask, setPlaceForTask] = useState([])
    const [orderAndProducts, setOrderAndProducts] = useState([])
    const [tasks, setTasks] = useState([])

    const [orderId, setOrderId] = useState()
    const [dateDelivery, setDateDelivery] = useState("")
    const [amountDriver, setAmountDriver] = useState()
    const [amountLoader, setAmountLoader] = useState()
    const [carId, setCarId] = useState()

    const [req, setReq] = useState([])
    const [sum, setSum] = useState(0)

    const [taskD, setTaskD] = useState({})
    const [drivers, setDrivers] = useState([])
    const [amountD, setAmountD] = useState([])
    const [loaders, setLoaders] = useState([])
    const [amountL, setAmountL] = useState([])
    const [routes, setRoutes] = useState([])

    const [user, setUser] = useState({})

    const [refu, setRefu] = useState("")
    const [idRef, setIdRef] = useState()
    const [routeTake, setRouteTake] = useState()

    const [displ, setDispl] = useState("none")
    const [displ2, setDispl2] = useState("none")
    const [displ3, setDispl3] = useState("none")
    const [displ4, setDispl4] = useState("none")


    const { id } = useParams()

    useEffect(() => {
        const fun = async () => {
            const response = await fetch(`http://localhost:8080/user/getPerson/${id}`)
            const data = await response.json()
            setUser(data)

            const response2 = await fetch("http://localhost:8080/car/getAllCar")
            const data2 = await response2.json()
            setCar(data2)

            //Ожидание принятия
            const response3 = await fetch("http://localhost:8080/order/getOrdersByState/Ожидание принятия")
            const data3 = await response3.json()
            setOrder(data3)

            const response4 = await fetch("http://localhost:8080/task/getAll")
            const data4 = await response4.json()
            setTasks(data4)

            const response5 = await fetch("http://localhost:8080/order/getAll")
            const data5 = await response5.json()
            setOrderForTask(data5)
        }
        fun()
    }, [])

    useEffect(() => {
        const fun = async () => {
            const response = await fetch(`http://localhost:8080/user/getPerson/${id}`)
            const data = await response.json()
            setUser(data)

            const response2 = await fetch("http://localhost:8080/car/getAllCar")
            const data2 = await response2.json()
            setCar(data2)

            //Ожидание принятия
            const response3 = await fetch("http://localhost:8080/order/getOrdersByState/Ожидание принятия")
            const data3 = await response3.json()
            setOrder(data3)

            const response4 = await fetch("http://localhost:8080/task/getAll")
            const data4 = await response4.json()
            setTasks(data4)

            const response5 = await fetch("http://localhost:8080/order/getAll")
            const data5 = await response5.json()
            setOrderForTask(data5)
        }
        fun()
    }, [updates])

    useEffect(() => {

    }, [tasks])

    useEffect(() => {
        if (car.length !== 0) {
            setCarId(car[0].id)
        }
    }, [car])

    useEffect(() => {
        const func = async () => {
            let storages = []
            let products = []
            for (let i = 0; i < order.length; i++) {
                const response = await fetch(`http://localhost:8080/pfo/getProducts/${order[i].id}`)
                const data = await response.json();
                for (let j = 0; j < data.length; j++) {
                    if (data[j] === data[data.length - 1]) {
                        storages.push(data[j].product.storage.address)
                    }
                    products.push(data[j])
                }
            }
            setOrderAndProducts(products)
            setPlace(storages)
        }
        func()
    }, [order])

    useEffect(() => {
        const func = async () => {
            let storages = []
            // let products = []
            for (let i = 0; i < orderForTask.length; i++) {
                const response = await fetch(`http://localhost:8080/pfo/getProducts/${orderForTask[i].id}`)
                const data = await response.json();
                for (let j = 0; j < data.length; j++) {
                    if (data[j] === data[data.length - 1] && orderForTask[i].state !== "Ожидание принятия") {
                        storages.push(data[j].product.storage.address)
                    }
                    // products.push(data[j])
                }
            }
            setPlaceForTask(storages)
        }
        func()
    }, [orderForTask])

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

    const addTask = async () => {

        if (dateDelivery.length !== 0 && amountDriver > 0 && amountLoader > 0) {
            const convDate = new Date(dateDelivery)
            const nowDate = new Date()
            if (convDate.getFullYear() >= nowDate.getFullYear() && convDate.getDate() >= nowDate.getDate() && convDate.getMonth() >= nowDate.getMonth()) {

                const DateConv = (String(convDate.getDate()).length === 1 ? "0" + convDate.getDate() : convDate.getDate()) + "." + (String(convDate.getMonth() + 1).length === 1 ? "0" + (convDate.getMonth() + 1) : (convDate.getMonth() + 1)) + "." + convDate.getFullYear()
                const newReq = {
                    order: { id: orderId },
                    route: null,
                    car: { id: carId },
                    amountDriver: amountDriver,
                    amountLoader: amountLoader,
                    deliveryDate: DateConv
                }
                await fetch("http://localhost:8080/task/saveTask", {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(newReq),
                })

                const newReqForOrder = {
                    id: orderId,
                    state: "Ожидание отправки"
                }

                await fetch("http://localhost:8080/order/updateOrderState", {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(newReqForOrder),
                })

                setOpenModal2("none")
                const u = updates + 1
                setUpdates(u)
            } else {
                toast.error('Дата должна быть задана этим днем или последующими', {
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

    const refuseOrder = async (id) => {
        openModalWindow("5")
        setIdRef(id)
    }

    const acceptRefuse = async () => {
        const newReqForOrder = {
            id: idRef,
            state: `Отказ, ${refu}`
        }

        await fetch("http://localhost:8080/order/updateOrderState", {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newReqForOrder),
        })

        const u = updates + 1
        setUpdates(u)
        setOpenModal5("none")
        setRefu("")
    }


    //начало модалки
    const [openModal, setOpenModal] = useState("none")
    const [openModal2, setOpenModal2] = useState("none")
    const [openModal3, setOpenModal3] = useState("none")
    const [openModal4, setOpenModal4] = useState("none")
    const [openModal5, setOpenModal5] = useState("none")

    const enter = () => {
        setOpenModal("none")
        setOpenModal2("none")
        setOpenModal3("none")
        setOpenModal4("none")
        setOpenModal5("none")
    }

    const takeOrder = (id) => {
        setOrderId(id)
        openModalWindow("2")
    }

    const closeModalWindow = (close) => {
        setOpenModal(close)
        setOpenModal2(close)
        setOpenModal3(close)
        setOpenModal4(close)
        setOpenModal5(close)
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
        else if (id === "4") {
            setOpenModal4("block")
        }
        else if (id === "5") {
            setOpenModal5("block")
        }
    }
    //конец модалки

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

    const editTask = async (task) => {
        setTaskD(task)
        let drives = []
        let loades = []
        const res = await fetch("http://localhost:8080/route/getRoutes")
        const dat = await res.json()
        let rou = []
        for (let i = 0; i < dat.length; i++) {
            if (dat[i].state !== "Построить") {
                rou.push(dat[i])
            }
        }
        if (rou.length !== 0) {
            if (task.route !== null) {
                setRouteTake(task.route.id)
            } else {
                setRouteTake(rou[0].id)
            }
        }
        setRoutes(rou)
        const response = await fetch(`http://localhost:8080/takenTask/getTasksByTask/${task.id}`)
        const data = await response.json()
        for (let i = 0; i < data.length; i++) {
            if (data[i].user.role === "DRIVER") {
                drives.push(data[i].user)
            }
            else if (data[i].user.role === "LOADER") {
                loades.push(data[i].user)
            }
        }
        setDrivers(drives)
        setLoaders(loades)
        drives = []
        loades = []
        while (drives.length < task.amountDriver) {
            drives.push(drives.length + 1)
        }
        setAmountD(drives)
        while (loades.length < task.amountLoader) {
            loades.push(loades.length + 1)
        }
        setAmountL(loades)
        openModalWindow("4")
    }

    const addRoute = async (task) => {
        const response = await fetch(`http://localhost:8080/pfo/getProducts/${task.order.id}`)
        const data = await response.json();
        const newroute = {
            fromPlace: data[0].product.storage.address,
            beforePlace: task.order.before,
            state: "Построить"
        }
        const res = await fetch("http://localhost:8080/route/saveRoute", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newroute),
        })
        const dat = await res.text()
        toast.success('Заявка отправлена', {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        })
    }

    const changeTask = async () => {
        const newUpd = {
            id: taskD.id,
            route: {
                id: routeTake
            }
        }
        await fetch("http://localhost:8080/task/updateTaskRoute", {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUpd),
        })
        toast.success('Маршрут изменен', {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        })
        setOpenModal4("none")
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
        <div >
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
            <div className={helpstl.hel} style={{ display: displ2 }}>Автопарк, в который добавляется машина и их характеристики</div>
            <div className={helpstl.hel} style={{ display: displ3 }}>Заказы, которые были заказаны клиентом</div>
            <div className={helpstl.hel} style={{ display: displ4 }}>Заказы, которые доставляются или были доставлены</div>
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
            <ModalWindow display={openModal2} close={closeModalWindow} headerText={"Принять заказ"} add={enter} nameButton={"Добавить"}>
                <div><input value={dateDelivery} onChange={e => setDateDelivery(e.target.value)} className={modalstl.input} type="date" /></div>
                <div><input value={amountLoader} onChange={e => setAmountLoader(e.target.value)} className={modalstl.input} type="text" placeholder='Количество грузчиков...' /></div>
                <div><input value={amountDriver} onChange={e => setAmountDriver(e.target.value)} className={modalstl.input} type="text" placeholder='Количество водителей...' /></div>
                <div>
                    <select value={carId} onChange={e => setCarId(e.target.value)} className={modalstl.select}>
                        {car.map(c => (
                            <option value={c.id}>{c.brandCar}, {c.numberCar}, {c.liftingCapacity} т.</option>
                        ))}
                    </select>
                </div>
                <div><button onClick={addTask} className={modalstl.button}>Добавить</button></div>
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
            <ModalWindow display={openModal4} close={closeModalWindow} headerText={"Детали перевозки"} add={enter} nameButton={"Добавить"}>
                <div className={modalstl.text}><b>Водители({taskD.amountDriver}):</b> </div>
                {drivers.map((dr, ind) => (
                    <div className={modalstl.text}>{ind + 1}. {dr.name}</div>
                ))}

                <div className={modalstl.text}><b>Грузчики({taskD.amountLoader}):</b> </div>
                {loaders.map((dr, ind) => (
                    <div className={modalstl.text}>{ind + 1}. {dr.name}</div>
                ))}
                <div className={modalstl.text}><b>Маршрут:</b> </div>
                <select value={routeTake} onChange={e => setRouteTake(e.target.value)} className={modalstl.select}>
                    {routes.map(rou => (
                        <option value={rou.id}>{rou.fromPlace} - {rou.beforePlace}</option>
                    ))}
                </select>
                <div onClick={() => addRoute(taskD)} className={modalstl.getRoute}>Запрос на маршрут</div>
                <div><button onClick={() => changeTask()} className={modalstl.button}>Изменить</button></div>
            </ModalWindow>
            <ModalWindow display={openModal5} close={closeModalWindow} headerText={"Причина отказа"} add={enter} nameButton={"Добавить"}>
                <div><input value={refu} onChange={e => setRefu(e.target.value)} className={modalstl.input} type="text" placeholder='Причина отказа...' /></div>
                <div><button onClick={() => acceptRefuse()} className={modalstl.button}>Отказать</button></div>
            </ModalWindow>
            <div style={{ display: "flex", flexDirection: "row" }}>
                <MenubarS imgArray={imageArray} screens={screen} giveId={takeId} imageName={nameImg} />
                <div className={mangstyle.profile} id='profile'>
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
                <div className={mangstyle.carpark} id='carpark'>
                    <div className={titlestl.title}>
                        <div className={titlestl.text}>
                            Автопарк
                        </div>
                        <div className={titlestl.other}>
                            <button className={titlestl.button} onClick={() => openModalWindow("1")}>
                                + Добавить машину
                            </button>
                            <div onMouseEnter={() => setDispl2("block")} onMouseLeave={() => setDispl2("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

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
                <div className={mangstyle.task} id='task'>
                    <div className={titlestl.title}>
                        <div className={titlestl.text}>
                            Заказы
                        </div>
                        <div onMouseEnter={() => setDispl3("block")} onMouseLeave={() => setDispl3("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                    </div>
                    <div style={{ display: vis }} className={mangstyle.allCars}>
                        {order.map((or, ind) => (
                            <div className={mangstyle.car}>
                                <div className={mangstyle.car_header}>
                                    <div><b>Заказ </b> №{or.id}</div>
                                </div>
                                <div className={mangstyle.car_content}>
                                    <div><b>Заказчик: </b> {or.client.name}</div>
                                    <div><b>Место загрузки:</b> {place[ind]}</div>
                                    <div><b>Место разгруски:</b> {or.before}</div>
                                    <div style={{ display: "flex", flexDirection: "row" }}><b>Груз:&nbsp;   </b> <div onClick={() => openDetails(or.id)} className={modalstl.moreDet}> Подробнее</div></div>
                                </div>
                                <div className={mangstyle.car_footer}>
                                    <button onClick={() => takeOrder(or.id)} className={mangstyle.enterCar}>Принять</button>
                                    <button onClick={() => refuseOrder(or.id)} className={mangstyle.deleteCar}>Отказаться</button>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
                <div className={mangstyle.transportation} id='transportation'>
                    <div className={titlestl.title}>
                        <div className={titlestl.text}>
                            Все заказы
                        </div>
                        <div onMouseEnter={() => setDispl4("block")} onMouseLeave={() => setDispl4("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                    </div>
                    <div className={mangstyle.allCars}>
                        {tasks.map((task, ind) => (
                            <div className={mangstyle.car}>
                                <div className={mangstyle.car_header}>
                                    <div><b>Заказ </b> № {task.order.id}</div>
                                </div>
                                <div className={mangstyle.car_content}>
                                    <div><b>Заказчик: </b> {task.order.client.name}</div>
                                    <div><b>Место загрузки:</b> {placeForTask[ind]}</div>
                                    <div><b>Место разгруски:</b> {task.order.before}</div>
                                    <div style={{ display: "flex", flexDirection: "row" }}><b>Груз:&nbsp;</b> <div onClick={() => openDetails(task.order.id)} className={modalstl.moreDet}> Подробнее</div></div>
                                    <div><b>Используемая машина:</b> {task.car.brandCar}, {task.car.numberCar}</div>
                                    <div style={{ display: "flex", flexDirection: "row" }}><b>Детали перевозки: &nbsp;</b> <div onClick={() => editTask(task)} className={modalstl.moreDet}> Подробнее</div></div>
                                    <div><b>Дата отправления:</b> {task.deliveryDate}</div>
                                    <div><b>Статус:</b> {task.order.state}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ManagerPage;