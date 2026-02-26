import React, { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import home from "../styles/homepage.module.css"
import truckR from "../assets/truck_right.png"
import truckW from "../assets/truckW.png"
import routeW from "../assets/routeW.png"
import personalW from "../assets/personalW.png"
import vacancyW from "../assets/vacancyW.png"
import orderW from "../assets/orderW.png"
import storageControlW from "../assets/storageControlW.png"
import imgComp1 from "../assets/difComp1.png"
import imgComp2 from "../assets/difComp2.png"
import imgComp3 from "../assets/difComp3.png"
import imgComp4 from "../assets/difComp4.png"
import imgComp5 from "../assets/difComp5.png"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MainPage = () => {

    const [widthImage, setWidthImage] = useState()
    const [pos, setPos] = useState("relative")

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")
    const [role, setRole] = useState("DRIVER")
    const [comment, setComment] = useState("")

    const [km, setKM] = useState();
    const [zag, setZag] = useState();
    const [raz, setRaz] = useState();
    const [weight, setWeight] = useState();
    const [money, setMoney] = useState();

    const sectionRef = useRef(null);

    const calcMoney = () => {
        if(zag === undefined || weight === undefined || raz === undefined || km === undefined){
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
        }else{
           const mon = Math.ceil((zag * weight + raz * km) * weight * 0.004)+150
        setMoney(`~ ${mon} BYN`) 
        }
        
    }

    const sendLetter = (e) => {
        e.preventDefault();
        const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/
        const phonePattern = /^\+375\s?(25|29|33|44|17)[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/
        if (name.length < 2) {
            toast.error('Недостаточно большое название компании или фио, минимальное 2', {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light"
                });
            if (!emailPattern.test(email)) {
                toast.error('Введите корректный адрес электронной почты', {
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
            if (!phonePattern.test(phoneNumber)) {
                toast.error('Введите номер телефона в формате +375 (XX) XXX-XX-XX', {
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
            if (!emailPattern.test(email)) {
                toast.error('Введите корректный адрес электронной почты', {
                    position: "top-center",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light"
                    });
                if (!phonePattern.test(phoneNumber)) {
                    toast.error('Введите номер телефона в формате +375 (XX) XXX-XX-XX', {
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
            else {
                if (!phonePattern.test(phoneNumber)) {
                    toast.error('Введите номер телефона в формате +375 (XX) XXX-XX-XX', {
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
                    const newRequest = {
                        name: name,
                        email: email,
                        phoneNumber: phoneNumber,
                        comment: comment,
                        role: role
                    }

                    fetch("http://localhost:8080/addPerson/addPerson", {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(newRequest),
                    })
                        .then(dat => dat.text())
                        .then(dat => toast.success('Заявка отправлена', {
                            position: "top-center",
                            autoClose: 3000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "light",
                        }))
                        .catch (console.error())
                }
            }

        }


    }

useEffect(() => {
    const resFun = () => {
        setWidthImage(window.innerHeight - 88)
    }

    window.addEventListener('resize', resFun);

    return () => window.removeEventListener('resize', resFun);

}, [])

const setPosition = (posi) => {
    setPos(posi)
}

const goComp = () =>{
    setTimeout(() => {
        sectionRef.current.scrollIntoView({ behavior: 'smooth' });
      }, 200);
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
        <Navbar comp={goComp} position={setPosition}>
            <div><a className={home.links} href='#main'>Главная</a></div>
            <div><a className={home.links} href='#about'>О нас</a></div>
            <div><a className={home.links} href='#appl'>Подать заявку</a></div>
        </Navbar>
        <div style={{ position: pos }}>
            <div id='main' className={home.infolayout}>
                <div className={home.infoContent}>
                    <h1 className={home.nameCompany}>Logistics Trans Group</h1>
                    <h3 className={home.tagline}>Доставит ваш груз в кротчайшие сроки</h3>
                    <h3 className={home.tagline}>в любую точку земного шара</h3>
                    <div className={home.partOfCompany}><a href='#appl' className={home.partOfCompanyLink}>Стать частью компании</a></div><br />
                    <div className={home.aboutCompany}><a href='#about' className={home.aboutCompanyLink}>Узнать больше о компании</a></div>
                </div>
                <div className={home.imgr}>
                    <img className={home.infoImage} src={truckR} style={{ width: `${widthImage}px` }} />
                </div>
            </div>
            <div id='about' className={home.aboutCompanyContent}>
                <h1 className={home.aboutTitle}>О нас</h1>
                <div className={home.treeFacts}>
                    <div className={home.fact}>
                        <img src={truckW} style={{ width: "50px", margin: "10px 0px 0px 0px" }} alt="" />
                        <div className={home.textBlock}>Большой автопарк</div>
                        <div className={home.underLine}></div>
                        <div className={home.textForAbout}>
                            Мы обладаем современным автопарком для перевозок любой сложности. Все автомобили оснащены новейшими системами безопасности.
                        </div>
                    </div>
                    <div className={home.fact}>
                        <img src={routeW} style={{ width: "50px", margin: "10px 0px 0px 0px" }} alt="" />
                        <div className={home.textBlock}>Оптимизация маршрутов и расписаний</div>
                        <div className={home.underLine}></div>
                        <div className={home.textForAbout}>
                            Логисты своими умениями оптимизируют маршрут для сокращения времени в пути и снижения транспортных расходов.
                        </div>
                    </div>
                    <div className={home.fact}>
                        <img src={personalW} style={{ width: "50px", margin: "10px 0px 0px 0px" }} alt="" />
                        <div className={home.textBlock}>Лучший персонал</div>
                        <div className={home.underLine}></div>
                        <div className={home.textForAbout}>
                            У нас работают опытные профессионалы, проходящие регулярное обучение для предоставления услуг на высшем уровне.                            </div>
                    </div>
                </div>
                <div className={home.treeFacts}>
                    <div className={home.fact}>
                        <img src={vacancyW} style={{ width: "50px", margin: "10px 0px 0px 0px" }} alt="" />
                        <div className={home.textBlock}>Ваканcии разного направления</div>
                        <div className={home.underLine}></div>
                        <div className={home.textForAbout}>
                            Предлагаем разнообразные вакансии. Присоединяйтесь к нашей команде и развивайте свою карьеру.
                        </div>
                    </div>
                    <div className={home.fact}>
                        <img src={orderW} style={{ width: "50px", margin: "10px 0px 0px 0px" }} alt="" />
                        <div className={home.textBlock}>Быстрая обработка заказов</div>
                        <div className={home.underLine}></div>
                        <div className={home.textForAbout}>
                            Обработка заказов происходит в момент когда заказ был создан. Менеджеры оперативно определяют необходимые ресурсы и распределяют задания среди рабочих.
                        </div>
                    </div>
                    <div className={home.fact}>
                        <img src={storageControlW} style={{ width: "50px", margin: "10px 0px 0px 0px" }} alt="" />
                        <div className={home.textBlock}>Удобный контроль складами и продукцией</div>
                        <div className={home.underLine}></div>
                        <div className={home.textForAbout}>
                            Для клиента представлена одина из самых удобных функций за контролем продукции. Это позволяет клиенту всегда быть в курсе состояния товаров.
                        </div>
                    </div>
                </div>
            </div>
            <div className={home.clientsCompany}>
                <h1 className={home.titleAppl}>Наши клиенты</h1>
                <div className={home.imgCompany}>
                    <img src={imgComp1} className={home.imgDifComp} alt="" />
                    <img src={imgComp2} className={home.imgDifComp} alt="" />
                    <img src={imgComp3} className={home.imgDifComp} alt="" />
                    <img src={imgComp4} className={home.imgDifComp} alt="" />
                    <img src={imgComp5} className={home.imgDifComp} alt="" />
                </div>
            </div>
            <div className={home.aboutCompanyContent}>
                <h1 className={home.titleAppl}>Калькулятор расчета<br />суммы за перевозку</h1>
                <div className={home.twoBlocks}>
                    <div className={home.twoInp}>
                        <input value={km} onChange={e => setKM(e.target.value)} type="number" className={home.calcInp} placeholder='Расстояние, км' />
                        <input value={weight} onChange={e => setWeight(e.target.value)} type="number" className={home.calcInp} placeholder='Вес груза, кг' />
                    </div>
                    <div className={home.twoInp}>
                        <input value={zag} onChange={e => setZag(e.target.value)} type="number" className={home.calcInp} placeholder='Количество грузчиков' />
                        <input value={raz} onChange={e => setRaz(e.target.value)} type="number" className={home.calcInp} placeholder='Количество водителей' />
                    </div>
                </div>
                <div style={{ display: "flex", justifyContent: "center", margin: "5px 0px 5px 0px", fontFamily: "Roboto", fontSize: "1.5rem", fontWeight: "500" }}>
                    <h1>{money}</h1>
                </div>
                <div style={{ display: "flex", justifyContent: "center", margin: "15px 0px 15px 0px" }}>
                    <button onClick={calcMoney} className={home.calcButton}>Рассчитать</button>
                </div>
            </div>
            <div ref={sectionRef} id='appl' className={home.applicatiionBlock}>
                <h1 className={home.titleAppl}>Подать заявку на<br />вступление в компанию</h1>
                <form onSubmit={sendLetter} className={home.applicatiionBlock}>
                    <input value={name} onChange={e => setName(e.target.value)} className={home.inputsAppl} type="text" placeholder='ФИО или название организации...' required title="Имя должно содержать только буквы и пробелы, максимум 50 символов" />
                    <input value={email} onChange={e => setEmail(e.target.value)} className={home.inputsAppl} type="email" placeholder='Электронная почта...' required />
                    <input value={phoneNumber} onChange={e => setPhoneNumber(e.target.value.replace(/[^\d+]/g, ''))} className={home.inputsAppl} pattern="\+375\s?\(?(?:25|29|33|44|17)\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}" type="tel" placeholder='Номер телефона...' />
                    <select value={role} onChange={e => setRole(e.target.value)} className={home.selectRole} name="" id="">
                        <option value="DRIVER">Водитель</option>
                        <option value="LOADER">Грузчик</option>
                        <option value="LOGISTICIAN">Логист</option>
                        <option value="MANAGER">Менеджер</option>
                        <option value="CLIENT">Клиент</option>
                    </select>
                    <textarea value={comment} onChange={e => setComment(e.target.value)} className={home.comment} placeholder='Комментарий...'></textarea>
                    <button onClick={sendLetter} className={home.sendAppl}>Отправить</button>
                </form>
            </div>
            <div className={home.footer}>
                <div className={home.footer_content}>
                    <div>Создатель дипломного проекта:</div>
                    <div>Генисев Никита Андреевич</div>
                </div>
                <div className={home.footer_content}>
                    <div>Учреждение образования:</div>
                    <div>Минский Государственный Колледж <br /> Цифровых Технологий</div>
                </div>
                <div className={home.footer_content}>
                    <div>Контактные данные:</div>
                    <div>Телефон: +375 (29) 343-94-58
                    </div>
                    <div>Телеграмм: @sterioboy</div>
                </div>
            </div>
        </div>
    </div>
);
}

export default MainPage;