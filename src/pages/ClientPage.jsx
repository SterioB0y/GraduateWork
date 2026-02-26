import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

import clientstyle from "../styles/clientpage.module.css"
import titlestl from "../styles/title.module.css"
import modalstl from "../styles/formodal.module.css"
import profilestl from "../styles/profile.module.css"

import storageimg from "../assets/storageS.png"
import profileimg from "../assets/profileS.png"
import productsimg from "../assets/productsS.png"
import requestimg from "../assets/requestS.png"
import boximg from "../assets/boxS.png"

// import filterimg from "../assets/filter.png"
import MenubarS from '../components/MenubarS';
import ModalWindow from '../components/ModalWindow';

import qeu from "../assets/question.png"
import helpstl from "../styles/help.module.css"

const ClientPage = () => {

    const [imageArray, setImageArray] = useState([profileimg, storageimg, productsimg, requestimg])
    const [screen, setScreen] = useState(["profile", "storage", "products", "request"])
    const [nameImg, setNameImg] = useState(["Профиль", "Склады", "Продукты", "Заказы"])

    const [storage, setStorage] = useState([])
    const [nameStor, setNameStor] = useState("")
    const [addressStor, setAddressStor] = useState("")

    const [num, setNum] = useState([1])
    const [updates, setUpdates] = useState(0)
    const [st, setSt] = useState(false)

    const [product, setProduct] = useState([])
    const [nameProd, setNameProd] = useState("")
    const [weightProd, setWeightProd] = useState(0)
    const [unitsProd, setUnitsProd] = useState("КГ")
    const [priceProd, setPriceProd] = useState(0)
    const [storId, setStorId] = useState()
    const [productId, setProductId] = useState()

    const [order, setOrder] = useState([])
    const [req, setReq] = useState([])
    const [sum, setSum] = useState(0)
    const [whoTakenReq, setWhoTakenReq] = useState("")
    const [beforeReq, setBeforeReq] = useState("")

    const [position, setPosition] = useState("relative")

    const [user, setUser] = useState({})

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

            const response2 = await fetch(`http://localhost:8080/storage/getStorages/${id}`)
            const data2 = await response2.json()
            setStorage(data2)


            const response3 = await fetch(`http://localhost:8080/order/getOrdersClient/${id}`)
            const data3 = await response3.json()
            setOrder(data3)
        }
        fun()


    }, [])

    useEffect(() => {
        const fun = async () => {

            const response = await fetch(`http://localhost:8080/user/getPerson/${id}`)
            const data = await response.json()
            setUser(data)

            const response2 = await fetch(`http://localhost:8080/storage/getStorages/${id}`)
            const data2 = await response2.json()
            setStorage(data2)


            const response3 = await fetch(`http://localhost:8080/order/getOrdersClient/${id}`)
            const data3 = await response3.json()
            setOrder(data3)
        }
        fun()
    }, [updates])

    useEffect(() => {
        if (storage.length > 0) {
            setStorId(storage[0].id);
            const fetchProducts = async () => {
                let allProducts = [];
                for (let i = 0; i < storage.length; i++) {
                    const response = await fetch(`http://localhost:8080/product/getProduct/${storage[i].id}`);
                    const data = await response.json();
                    for (let j = 0; j < data.length; j++) {
                        allProducts.push(data[j])
                    }
                }
                setProduct(allProducts);
            }
            fetchProducts();
        }
    }, [storage]);

    //uiuuuuiuuuiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii
    const addReq = async () => {
        let asd = false
        for (let i = 0; i < num.length; i++) {
            const weight = parseFloat(document.getElementById(`weight${num[i]}`).value)
            const volume = document.getElementById(`volume${num[i]}`).value
            const amount = document.getElementById(`amount${num[i]}`).value
            if (weight === NaN || volume.length === 0 || amount.length === 0) {
                asd = true
                break
            }
        }
        if (whoTakenReq.length !== 0 && beforeReq.length !== 0 && asd === false) {
            const newReqToOrder = {
                client: {
                    id: id
                },
                whoTaken: whoTakenReq,
                before: beforeReq,
                state: "Ожидание принятия"
            }

            await fetch("http://localhost:8080/order/saveOrder", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newReqToOrder),
            })
            setSt(true)
            setOpenModal3("none")
        } else {
            toast.error('Не все поля заполнены', {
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

    useEffect(() => {
        if (st === true) {


            const fun = async () => {
                for (let i = 0; i < num.length; i++) {
                    const prodId = parseInt(document.getElementById(`prodId${num[i]}`).value)
                    const weight = parseFloat(document.getElementById(`weight${num[i]}`).value)
                    const pack = document.getElementById(`pack${num[i]}`).value
                    const volume = document.getElementById(`volume${num[i]}`).value
                    const amount = document.getElementById(`amount${num[i]}`).value


                    let price = 0
                    let wProd = 0
                    for (let i = 0; i < product.length; i++) {
                        if (product[i].id === prodId) {
                            wProd += product[i].weight
                            price += weight * product[i].price
                        }
                    }

                    const response = await fetch(`http://localhost:8080/order/getOrdersClient/${id}`)
                    const data = await response.json();
                    const newReq = {
                        order: {
                            id: data[data.length - 1].id
                        },
                        product: {
                            id: prodId
                        },
                        weight: weight,
                        pack: pack,
                        volume: volume,
                        amount: amount,
                        price: price
                    }
                    await fetch("http://localhost:8080/pfo/saveProduct", {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(newReq),
                    })

                    const reqst = {
                        id: prodId,
                        weight: wProd - weight
                    }
                    await fetch("http://localhost:8080/product/update", {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(reqst),
                    })

                }
                setSt(false)
                setNum([1])
                document.getElementById(`weight${num[0]}`).value = ""
                document.getElementById(`volume${num[0]}`).value = ""
                document.getElementById(`amount${num[0]}`).value = ""
                const u = updates + 1
                setUpdates(u)
            }
            fun()

        }
    }, [st])

    const addProd = async () => {

        if (nameProd.length !== 0 && weightProd >= 0 && priceProd !== 0) {
            const newRequest = {
                name: nameProd,
                storage: {
                    id: storId
                },
                weight: weightProd,
                units: unitsProd,
                price: priceProd
            }
            await fetch("http://localhost:8080/product/addProduct", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newRequest),
            })
            setNameProd("")
            setWeightProd(0)
            setPriceProd(0)

            setOpenModal2("none")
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

    const changeProdOp = async (prod) => {
        setProductId(prod.id)
        setNameProd(prod.name)
        setWeightProd(prod.weight)
        setUnitsProd(prod.units)
        setPriceProd(prod.price)
        setStorId(prod.storage.id)
        openModalWindow("4")
    }

    const changeProd = async () => {
        if (nameProd.length !== 0 && weightProd >= 0 && priceProd !== 0) {
            const newUpdProd = {
                id: productId,
                name: nameProd,
                weight: weightProd,
                units: unitsProd,
                price: priceProd,
                storage: {
                    id: storId
                }
            }

            await fetch("http://localhost:8080/product/updateProd", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newUpdProd),
            })

            setOpenModal4("none")
            setPosition("relative")
            setNameProd("")
            setWeightProd(0)
            setPriceProd(0)
            const u = updates + 1
            setUpdates(u)
        }
        else {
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


    const addStor = async () => {
        if (nameStor.length !== 0 && addressStor.length !== 0) {
            const newRequest = {
                name: nameStor,
                address: addressStor,
                owner: {
                    id: id
                }
            }

            await fetch("http://localhost:8080/storage/saveStorage", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newRequest),
            })
            setNameStor("")
            setAddressStor("")
            setOpenModal("none")
            const u = updates + 1
            setUpdates(u)
        } else {
            toast.error('Не все поля заполнены', {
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

    const closeModalWindow = (close) => {
        setOpenModal(close)
        setOpenModal2(close)
        setOpenModal3(close)
        setOpenModal4(close)
        setOpenModal5(close)
        setPosition("relative")
    }

    function openModalWindow(id) {
        if (id === "1") {
            setOpenModal("block")
        }
        else if (id === "2") {
            setOpenModal2("block")
            setNameProd("")
            setWeightProd(0)
            setPriceProd(0)
        }
        else if (id === "3") {
            setOpenModal3("block")
        }
        else if (id === "4") {
            setPosition("fixed")
            setOpenModal4("block")
        }
        else if (id === "5") {
            setOpenModal5("block")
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
        openModalWindow("5")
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

    const delStor = async (id) => {
        await fetch(`http://localhost:8080/storage/delete/${id}`, {
            method: 'DELETE'
        })
        const u = updates + 1
        setUpdates(u)
    }

    const addP = () => {
        setNum(prevNum => [...prevNum, prevNum.length + 1])
    }

    useEffect(() => { }, [num])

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
            <div className={helpstl.hel} style={{ display: displ2 }}>Добавление складов, для учета своей продукции</div>
            <div className={helpstl.hel} style={{ display: displ3 }}>Добавления продукции, для учета и для дальнейшего заказа этой продукции</div>
            <div className={helpstl.hel} style={{ display: displ4 }}>Заказы, которые были заказаны или доставлены</div>
            {/* <Menubar imgArray={imageArray} screens={screen} giveId={takeId} /> */}
            <ModalWindow display={openModal} close={closeModalWindow} headerText={"Добавить склад"} add={enter} nameButton={"Добавить"}>
                <div><input value={nameStor} onChange={e => setNameStor(e.target.value)} className={modalstl.input} type="text" placeholder='Название склада...' /></div>
                <div><input value={addressStor} onChange={e => setAddressStor(e.target.value)} className={modalstl.input} type="text" placeholder='Адрес склада...' /></div>
                <div><button onClick={addStor} className={modalstl.button}>Добавить</button></div>
            </ModalWindow>
            <ModalWindow display={openModal2} close={closeModalWindow} headerText={"Добавить продукт"} add={enter} nameButton={"Добавить"}>
                <div><input value={nameProd} onChange={e => setNameProd(e.target.value)} className={modalstl.input} type="text" placeholder='Название продукта...' /></div>
                <div><input value={weightProd} onChange={e => setWeightProd(e.target.value)} style={{ width: "120px", margin: "0px 10px 0px 0px" }} className={modalstl.input} type="text" placeholder='Количество...' />
                    <select value={unitsProd} onChange={e => setUnitsProd(e.target.value)} style={{ width: "120px" }} className={modalstl.select}>
                        <option value="кг">КГ</option>
                        <option value="шт">ШТ</option>
                    </select>
                </div>
                <div><input value={priceProd} onChange={e => setPriceProd(e.target.value)} className={modalstl.input} type="number" placeholder='Цена за единицу...' /></div>
                <div>
                    <select value={storId} onChange={e => setStorId(e.target.value)} className={modalstl.select}>
                        {storage.map(stor => (
                            <option value={stor.id}>{stor.name}</option>
                        ))}
                    </select>
                </div>
                <div><button onClick={addProd} className={modalstl.button}>Добавить</button></div>
            </ModalWindow>
            <ModalWindow display={openModal3} close={closeModalWindow} headerText={"Заказать грузоперевозку"} add={enter} nameButton={"Добавить"}>
                <div>
                    <div style={{ display: "flex", justifyContent: "end" }}><button onClick={addP} className={modalstl.addRight}>+ Добавить продукт</button></div>
                    <table className={modalstl.table}>
                        <thead>
                            <tr>
                                <th className={modalstl.th} style={{ width: "200px" }}>
                                    Продукт
                                </th>
                                <th className={modalstl.th}>
                                    Кол-во продукции
                                </th>
                                <th className={modalstl.th} style={{ width: "200px" }}>
                                    Упаковка
                                </th>
                                <th className={modalstl.th}>
                                    Объем, м<sup>3</sup>
                                </th>
                                <th className={modalstl.th}>
                                    Количество
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {num.map((i, index) => (
                                <tr>
                                    <td className={modalstl.th}>
                                        <select id={`prodId${i}`} className={modalstl.select} style={{ margin: "5px 5px 5px 5px" }}>
                                            {product.map(prod => (
                                                <option value={prod.id}>{prod.name}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className={modalstl.th}>
                                        <input id={`weight${i}`} className={modalstl.input} type="number" style={{ width: "90%", margin: "0px 5px 0px 5px" }} />
                                    </td>
                                    <td className={modalstl.th}>
                                        <select id={`pack${i}`} style={{ margin: "5px 5px 5px 5px" }} className={modalstl.select}>
                                            <option value="Коробка">Коробка</option>
                                            <option value="Ящик">Ящик</option>
                                            <option value="Паллето">Паллето</option>
                                            <option value="Бочка">Бочка</option>
                                            <option value="Мешок">Мешок</option>
                                        </select>
                                    </td>
                                    <td className={modalstl.th}>
                                        <input id={`volume${i}`} className={modalstl.input} type="number" style={{ width: "90%", margin: "0px 5px 0px 5px" }} />
                                    </td>
                                    <td className={modalstl.th}>
                                        <input id={`amount${i}`} className={modalstl.input} type="number" style={{ width: "90%", margin: "0px 5px 0px 5px" }} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div style={{ display: "flex", justifyContent: "end" }}><input value={whoTakenReq} onChange={e => setWhoTakenReq(e.target.value)} className={modalstl.input} type="text" placeholder='Получатель...' /></div>
                <div style={{ display: "flex", justifyContent: "end" }}><input value={beforeReq} onChange={e => setBeforeReq(e.target.value)} className={modalstl.input} type="text" placeholder='Место получателя...' /></div>
                <div style={{ display: "flex", justifyContent: "end" }}><button onClick={addReq} className={modalstl.button}>Заказать</button></div>
            </ModalWindow>
            <ModalWindow display={openModal4} close={closeModalWindow} headerText={"Добавить склад"} add={enter} nameButton={"Добавить"}>
                <div><input value={nameProd} onChange={e => setNameProd(e.target.value)} className={modalstl.input} type="text" placeholder='Название продукта...' /></div>
                <div><input value={weightProd} onChange={e => setWeightProd(e.target.value)} style={{ width: "120px", margin: "0px 10px 0px 0px" }} className={modalstl.input} type="text" placeholder='Количество...' />
                    <select value={unitsProd} onChange={e => setUnitsProd(e.target.value)} style={{ width: "120px" }} className={modalstl.select}>
                        <option value="кг">КГ</option>
                        <option value="шт">ШТ</option>
                    </select>
                </div>
                <div><input value={priceProd} onChange={e => setPriceProd(e.target.value)} className={modalstl.input} type="number" placeholder='Цена за единицу...' /></div>
                <div>
                    <select value={storId} onChange={e => setStorId(e.target.value)} className={modalstl.select}>
                        {storage.map(stor => (
                            <option value={stor.id}>{stor.name}</option>
                        ))}
                    </select>
                </div>
                <div><button onClick={changeProd} className={modalstl.button}>Изменить</button></div>
            </ModalWindow>
            <ModalWindow display={openModal5} close={closeModalWindow} headerText={"Добавить склад"} add={enter} nameButton={"Добавить"}>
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
            <div className={clientstyle.profile} id='profile'>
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
            <div className={clientstyle.storage} id='storage'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Склады
                    </div>
                    <div className={titlestl.other}>
                        <button className={titlestl.button} onClick={() => openModalWindow("1")}>
                            + Добавить склад
                        </button>

                        <div onMouseEnter={() => setDispl2("block")} onMouseLeave={() => setDispl2("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>
                    </div>
                </div>
                <div className={clientstyle.storages}>
                    {storage.map(st => (
                        <div className={clientstyle.storageAbout}>

                            <div className={clientstyle.storageAbout_header}>
                                <img src={storageimg} style={{ width: "60px" }} alt="" />
                            </div>
                            <div className={clientstyle.storageAbout_content}>
                                <div style={{ margin: "0px 0px 5px 0px" }}><b>Склад</b></div>
                                <div style={{ margin: "0px 0px 5px 0px" }}><b> Название склада: </b>{st.name}</div>
                                <div><b>Адрес склада: </b>{st.address}</div>
                            </div>
                            <div className={clientstyle.storageAbout_footer}>
                                <button onClick={() => delStor(st.id)} className={clientstyle.deleteStorage}>Удалить</button>
                            </div>
                        </div>
                    )
                    )
                    }
                </div>
            </div>
            <div style={{ position: position }} className={clientstyle.products} id='products'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Продукты
                    </div>
                    <div className={titlestl.other}>
                        <button className={titlestl.button} onClick={() => openModalWindow("2")}>
                            + Добавить продукт
                        </button>
                        <div onMouseEnter={() => setDispl3("block")} onMouseLeave={() => setDispl3("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                    </div>
                </div>
                <div className={clientstyle.allProducts}>
                    {product.map(pr => (
                        <div className={clientstyle.product}>
                            <div className={clientstyle.product_header}>
                                <img src={boximg} style={{ width: "100px" }} alt="" />
                            </div>
                            <div className={clientstyle.product_content}>
                                <div><b>Название: </b>{pr.name}</div>
                                <div><b>Количество: </b>{pr.weight} {pr.units}</div>
                                <div><b>Цена за единицу:</b> {pr.price} BYN</div>
                                <div><b>Склад: </b> {pr.storage.name}</div>
                            </div>
                            <div className={clientstyle.product_footer}>
                                <button onClick={() => changeProdOp(pr)} className={clientstyle.deleteProduct}>Изменить</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className={clientstyle.request} id='request'>
                <div className={titlestl.title}>
                    <div className={titlestl.text}>
                        Заказы
                    </div>
                    <div className={titlestl.other}>
                        <button className={titlestl.button} onClick={() => openModalWindow("3")}>
                            + Заказать грузоперевозку
                        </button>
                        <div onMouseEnter={() => setDispl4("block")} onMouseLeave={() => setDispl4("none")} > <img src={qeu} style={{ width: "30px", margin: "0px 10px 0px 0px" }} alt="" /> </div>

                    </div>
                </div>
                <div className={clientstyle.allrequest}>
                    {order.map(re => (
                        <div className={clientstyle.newRequest}>
                            <div className={clientstyle.request_header}>
                                <div><b>Заказ</b> №{re.id}</div>
                            </div>
                            <div className={clientstyle.request_content}>
                                <div style={{ display: "flex", flexDirection: "row" }}><b>Груз:&nbsp; </b><div onClick={() => openDetails(re.id)} className={modalstl.moreDet}> Подробнее</div></div>
                                <div><b>Кому: </b>{re.whoTaken}</div>
                                <div><b>Место перевозки: </b>{re.before}</div>
                                <div><b>Состояние заказа: </b>{re.state}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ClientPage;