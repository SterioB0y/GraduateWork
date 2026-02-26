import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

import logicstyle from "../styles/logisticpage.module.css"
import taskimg from "../assets/taskS.png"
import profileimg from "../assets/profileS.png"
import routeimg from "../assets/routesS.png"
import profilestl from "../styles/profile.module.css"
import titlestl from "../styles/title.module.css"

// import filterimg from "../assets/filter.png"
import Menubar from '../components/Menubar';
import Maps from '../components/Map';
import MenubarS from '../components/MenubarS';
import MapYa from '../components/MapYa';

import qeu from "../assets/question.png"
import helpstl from "../styles/help.module.css"

const LogisticPage = () => {

    const [imageArray, setImageArray] = useState([profileimg, taskimg, routeimg])
    const [screen, setScreen] = useState(["profile", "task", "route"])
    const [nameImg, setNameImg] = useState(["Профиль", "Заказы", "Все маршруты"])

    const [openMap, setOpenMap] = useState("none")
    const [user, setUser] = useState({})

    const { id } = useParams()
    const [updates, setUpdates] = useState(0)

    const [displ, setDispl] = useState("none")
    const [displ2, setDispl2] = useState("none")
    const [displ3, setDispl3] = useState("none")
    const [coordRoute, setCoordRoute] = useState([])
    const [routes, setRoutes] = useState([])
    const [notRoute, setNotRoute] = useState([])
    const [yRoute, setYRoute] = useState([])
    const [route, setRoute] = useState([])
    const [routeId, setRouteId] = useState({})

    const takeRoute = (route) => {
        setRoute(route)
    }

    useEffect(() => {
        const fun = async () => {
            if (route.length !== 0) {
                let r = ""
                for (let i = 0; i < route.length; i++) {
                    if (route[i] !== route[route.length - 1]) {
                        r += route[i] + "; "
                    }
                    else {
                        r += route[i]
                    }
                }
                const newReq = {
                    id: routeId.id,
                    logistician: {
                        id: id
                    },
                    state: "Построенно",
                    dataRoute: r
                }
                await fetch("http://localhost:8080/route/update", {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(newReq),
                })
                const u = updates + 1
                setUpdates(u)
                setOpenMap("none")
                toast.success('Маршрут создан', {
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
        }
        fun()
    }, [route])

    useEffect(() => {
        const fun = async () => {
            const response = await fetch(`http://localhost:8080/user/getPerson/${id}`)
            const data = await response.json()
            setUser(data)
            const response2 = await fetch(`http://localhost:8080/route/getRoutes`)
            const data2 = await response2.json()
            setRoutes(data2)
        }
        fun()
    }, [])

    useEffect(() => {

        const fun = async () => {
            const response = await fetch(`http://localhost:8080/user/getPerson/${id}`)
            const data = await response.json()
            setUser(data)
            const response2 = await fetch(`http://localhost:8080/route/getRoutes`)
            const data2 = await response2.json()
            setRoutes(data2)
        }
        fun()
    }, [updates])

    useEffect(() => {
        let n = []
        let y = []
        for (let i = 0; i < routes.length; i++) {
            if (routes[i].state === "Построить") {
                n.push(routes[i])
            }
            else {
                y.push(routes[i])
            }
        }
        let textRoute = ""
        let cRoute = []
        for (let i = 0; i < y.length; i++) {
            let r = y[i].dataRoute.split(";")
            for (let j = 0; j < r.length; j++) {
                textRoute += `${r[j]}~`
            }
            textRoute = textRoute.replace(/\s+/g, '')
            cRoute.push(textRoute)
            textRoute = ""
        }
        setCoordRoute(cRoute)
        setYRoute(y)
        setNotRoute(n)
    }, [routes])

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

    useEffect(() => { }, [routeId])

    function mapOpen(id) {
        if (openMap === "none") {
            setOpenMap("block")
            setRouteId(id)
        }
        else {
            setOpenMap("none")
        }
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
            <MenubarS imgArray={imageArray} screens={screen} giveId={takeId} imageName={nameImg} />
            <div className={helpstl.hel} style={{ display: displ }}>Профиль, где можно просмотреть свои данные и изменить пароль</div>
            <div className={helpstl.hel} style={{ display: displ2 }}>Задание, где логист на карте выстовляет точки и записывает координаты в поля</div>
            <div className={helpstl.hel} style={{ display: displ3 }}>Все маршруты, которые были созданы</div>
            {/* <Menubar imgArray={imageArray} screens={screen} giveId={takeId} /> */}
            <div className={logicstyle.profile} id='profile'>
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
            <div className={logicstyle.task} id='task'>
                <div id='map' style={{ display: openMap }} className={logicstyle.map}>
                    <div onClick={() => mapOpen()} style={{ textAlign: "left", cursor: "pointer" }}>X</div>
                    <div className={logicstyle.mapReal}>
                        {/* <Maps /> */}
                        <MapYa cords={takeRoute} data={routeId} />
                    </div>

                </div>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Маршруты
                    </div>
                    <div onMouseEnter={() => setDispl2("block")} onMouseLeave={() => setDispl2("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                </div>
                <div className={logicstyle.newOrders}>
                    {notRoute.map((rou) => (
                        <div className={logicstyle.order}>
                            <div className={logicstyle.order_header}>
                                Заказ № {rou.id}
                            </div>
                            <div className={logicstyle.order_content}>
                                <div><b>От: </b> {rou.fromPlace}</div>
                                <div><b>До: </b> {rou.beforePlace}</div>
                            </div>
                            <div className={logicstyle.order_footer}>
                                <button onClick={() => mapOpen(rou)} className={logicstyle.accept}>Принять</button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
            <div className={logicstyle.route} id='route'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Все маршруты
                    </div>
                    <div onMouseEnter={() => setDispl3("block")} onMouseLeave={() => setDispl3("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                </div>
                <div className={logicstyle.newOrders}>
                    {yRoute.map((rou, ind) => (
                        <div className={logicstyle.order}>
                            <div className={logicstyle.order_header}>
                                Маршрут № {rou.id}
                            </div>
                            <div className={logicstyle.order_content}>
                                <div><b>От: </b> {rou.fromPlace}</div>
                                <div><b>До: </b> {rou.beforePlace}</div>
                                <div style={{ margin: "10px 0px 10px 0px" }}><a target="_blank" className={logicstyle.openYaM} href={`https://yandex.by/maps/26034/zhodzina/?mode=routes&rtext=${coordRoute[ind]}&rtt=auto&ruri=~&z=10`}>Открыть маршрут</a></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default LogisticPage;