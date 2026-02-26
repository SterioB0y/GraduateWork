import React, { useEffect, useState } from 'react';
import dayjs from "dayjs";
import { generateDate, months } from "../utils/calendar";
import cn from "../utils/cn";
import { GrFormNext, GrFormPrevious } from "react-icons/gr";
import logicstyle from "../styles/logisticpage.module.css"
import { ToastContainer, toast } from 'react-toastify';

const Calendar = ({ uId, role, upd }) => {

	const days = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
	const currentDate = dayjs();
	const [today, setToday] = useState(currentDate);
	const [selectDate, setSelectDate] = useState(currentDate);
	const [datas, setDatas] = useState([])
	const [updates, setUpdates] = useState(0)
	const [tasks, setTasks] = useState(
		{
			"id": 3,
			"order": {
				"id": 19,
				"client": {
					"id": 11,
					"name": "Леонардо",
					"email": "leonardo@mail.ru",
					"phoneNumber": "+375(29) 375 28 90",
					"role": "CLIENT"
				},
				"whoTaken": "Мандарин",
				"before": "ул. Алматьево, 9",
				"costDelivery": null,
				"state": "Ожидание отправки"
			},
			"route": {
				"id": 4,
				"fromPlace": "ул. Казинца 91к, Минск",
				"beforePlace": "ул. Кнорина 19, Минск",
				"dataRoute": "",
				"logistician": {
					"id": 10,
					"name": "Алычов Алексей Вадимович",
					"email": "job@mail.ru",
					"phoneNumber": "+375(29) 345 67 89",
					"role": "LOGISTICIAN"
				},
				"state": "Построить"
			},
			"car": {
				"id": 2,
				"brandCar": "Volvo turbo",
				"numberCar": "1000-7 XC",
				"type": "С открытым кузовом",
				"liftingCapacity": 10,
				"useNow": null,
				"state": "Целая"
			},
			"amountDriver": 1,
			"amountLoader": 3,
			"deliveryDate": "05.06.2024",
			"state": null
		}
	)
	const [coord, setCoord] = useState("")
	const [dates, setDates] = useState(["17.05.2024"])
	const [see, setSee] = useState("")

	useEffect(() => {
		const fun = async () => {
			const response = await fetch("http://localhost:8080/task/getAll")
			const data = await response.json()
			setDatas(data)
		}
		fun()
	}, [])

	useEffect(() => {
		const fun = async () => {
			const response = await fetch("http://localhost:8080/task/getAll")
			const data = await response.json()
			setDatas(data)
		}
		fun()
		
	}, [updates])

	useEffect(() => {
		let d = []
		for (let i = 0; i < datas.length; i++) {
			d.push(datas[i].deliveryDate)
		}
		setDates(d)
	}, [datas])

	useEffect(() => {
		const fun = async () => {
			for (let i = 0; i < dates.length; i++) {
				const nowD = `${String(selectDate.toDate().getDate()).padStart(2, '0')}.${String(selectDate.toDate().getMonth() + 1).padStart(2, '0')}.${selectDate.toDate().getFullYear()}`
				if (dates[i] === nowD) {
					try {
						const response = await fetch(`http://localhost:8080/takenTask/getTaskByUAndT/${datas[i].id}/${uId}`)
						const data = await response.json()
						console.log(data)
						setTasks(null)
						setSee("block");
					}
					catch (e) {
						setTasks(datas[i])
						let textRoute = ""
						let r = datas[i].route.dataRoute.split(";")
						for (let j = 0; j < r.length; j++) {
							textRoute += `${r[j]}~`
						}
						textRoute = textRoute.replace(/\s+/g, '')
						setCoord(textRoute)
						setSee("block");
					}



					break;
				}
				else {
					setSee("none")
				}
			}
		}
		fun()
	}, [selectDate])

	useEffect(() => {
		
	}, [tasks, coord])

	function task(date) {
		const nowD = `${String(date.toDate().getDate()).padStart(2, '0')}.${String(date.toDate().getMonth() + 1).padStart(2, '0')}.${date.toDate().getFullYear()}`

		let str = "bg-green-600 text-white"
		let bool = false
		for (let i = 0; i < dates.length; i++) {
			if (nowD === dates[i]) {
				bool = true
				break
			}
		}

		if (bool) {
			return str
		}
		else {
			return ""
		}
	}

	const takeTask = async (id) => {
		const newReq = {
			task: {
				id: id
			},
			user: {
				id: uId
			},
			state: "Выполняет"
		}
		
		await fetch("http://localhost:8080/takenTask/save", {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(newReq),
		})
		toast.success('Задание принято', {
			position: "top-center",
			autoClose: 3000,
			hideProgressBar: false,
			closeOnClick: true,
			pauseOnHover: true,
			draggable: true,
			progress: undefined,
			theme: "light",
		})
		upd()
		const u = updates + 1
        setUpdates(u)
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
			<div className="flex gap-10 sm:divide-x justify-center sm:w-1/2 mx-auto  h-screen items-center sm:flex-row flex-col">

				<div className="w-96 h-96 ">
					<div className="flex justify-between items-center">
						<h1 className="select-none font-semibold">
							{months[today.month()]}, {today.year()}
						</h1>
						<div className="flex gap-10 items-center ">
							<GrFormPrevious
								className="w-5 h-5 cursor-pointer hover:scale-105 transition-all"
								onClick={() => {
									setToday(today.month(today.month() - 1));
								}}
							/>
							<h1
								className=" cursor-pointer hover:scale-105 transition-all"
								onClick={() => {
									setToday(currentDate);
								}}
							>
								Сегодня
							</h1>
							<GrFormNext
								className="w-5 h-5 cursor-pointer hover:scale-105 transition-all"
								onClick={() => {
									setToday(today.month(today.month() + 1));
								}}
							/>
						</div>
					</div>
					<div className="grid grid-cols-7 ">
						{days.map((day, index) => {
							return (
								<h1
									key={index}
									className="text-sm text-center h-14 w-14 grid place-content-center text-gray-500 select-none"
								>
									{day}
								</h1>
							);
						})}
					</div>

					<div className=" grid grid-cols-7 ">
						{generateDate(today.month(), today.year()).map(
							({ date, currentMonth, today }, index) => {
								return (
									<div
										key={index}
										className="p-2 text-center h-14 grid place-content-center text-sm border-t"
									>
										<h1
											className={cn(
												currentMonth ? "" : "text-gray-400",
												today
													? "bg-red-600 text-white"
													: "",
												task(date),
												selectDate
													.toDate()
													.toDateString() ===
													date.toDate().toDateString()
													? "bg-black text-white"
													: "",
												"h-10 w-10 rounded-full grid place-content-center hover:bg-black hover:text-white transition-all cursor-pointer select-none"
											)}
											onClick={() => {
												setSelectDate(date);
											}}
										>
											{date.date()}
										</h1>
									</div>
								);
							}
						)}
					</div>
				</div>
				<div className="h-96 w-96 sm:px-5">
					<h1 className=" font-semibold">
						Заказы на {selectDate.toDate().toDateString()}
					</h1>
					<p className="text-black-400" style={{ display: see }}>
						{tasks !== null ? <div>
							<div>От: {tasks.route !== null ? tasks.route.fromPlace : ""}</div>
							<div>До: {tasks.route !== null ? tasks.route.beforePlace : ""}</div>
							{(tasks.route.dataRoute).length !== 0 ? <div style={{ margin: "10px 0px 10px 0px" }}><a target="_blank" className={logicstyle.openYaM} href={`https://yandex.by/maps/26034/zhodzina/?mode=routes&rtext=${coord}&rtt=auto&ruri=~&z=10`}>Открыть маршрут</a></div> : ""}
							<button onClick={() => takeTask(tasks.id)} style={{ backgroundColor: "rgb(43, 240, 22)", color: "#fff", padding: "3px 9px", borderRadius: "5px" }}>Принять</button>
						</div>
							: <div>Вы уже взяли это задание или места для этого задания закончились</div>
						}
					</p>
				</div>
			</div>
		</div>
	);
}


export default Calendar;