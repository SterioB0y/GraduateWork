import React, { useState } from "react";
import { YMaps, Map, Placemark } from '@pbe/react-yandex-maps';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';
import mapstl from "../styles/map.module.css"

const MapYa = ({ cords, data }) => {
    const apiKey = "9260b7be-b317-4560-9b41-9e9423fe2428";
    const [coordinates, setCoordinates] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const handleRightClick = (e) => {
        const coords = e.get('coords');
        setCoordinates(coords);
        navigator.clipboard.writeText(`${coords[0].toFixed(6)}, ${coords[1].toFixed(6)}`)
            .then()
            .catch(err => console.error(err))
    };

    const [c1, setC1] = useState("")
    const [c2, setC2] = useState("")
    const [c3, setC3] = useState("")

    const addRoute = () => {
        if (c1.length !== 0 && c3.length !== 0) {
            let r = []
            if (c1.length !== 0) {
                r.push(c1)
            }
            if (c2.length !== 0) {
                r.push(c2)

            }
            if (c3.length !== 0) {
                r.push(c3)

            }

            cords(r)
        }
        else{
            toast.error('Надо задать хотябы начальную и конечную точку', {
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

    const handleSearch = async () => {
        try {
            const response = await axios.get(
                `https://geocode-maps.yandex.ru/1.x/?format=json&apikey=${apiKey}&geocode=${searchQuery}`
            );

            if (response.data.response.GeoObjectCollection.featureMember.length > 0) {
                const pos = response.data.response.GeoObjectCollection.featureMember[0].GeoObject.Point.pos.split(' ');
                const coords = [parseFloat(pos[1]), parseFloat(pos[0])];
                setCoordinates(coords);
                navigator.clipboard.writeText(`${coords[0].toFixed(6)}, ${coords[1].toFixed(6)}`)
                    .then()
                    .catch(err => console.error(err))
            }
        } catch (error) {
            console.error('Error fetching geocode data:', error);
        }
    };

    return (
        <YMaps query={{ apikey: apiKey }}>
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
            <div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Введите место для поиска"
                    className={mapstl.inp}
                />
                <button className={mapstl.but} onClick={handleSearch}>Поиск</button>
                <div style={{ display: "flex", flexDirection: "row" }}>
                    <div style={{ display: "flex", flexDirection: "row" }}><b>От:</b> &nbsp;<div>{data.fromPlace}</div> &nbsp; --- &nbsp;</div>
                    <div style={{ display: "flex", flexDirection: "row" }}><b>До:</b> &nbsp;<div>{data.beforePlace}</div></div>
                </div>

            </div>
            <Map
                defaultState={{
                    center: [54.123363, 28.336564],
                    zoom: 9,
                    controls: [],
                }}
                width="83%"
                height="70%"
                onClick={(e) => e.preventDefault()} // Prevent default left click action
                onContextMenu={handleRightClick} // Handle right click
            >
                {coordinates && <Placemark geometry={coordinates} />}
            </Map>
            {coordinates && (
                <div>
                    Координаты: {coordinates[0].toFixed(6)}, {coordinates[1].toFixed(6)}
                </div>
            )}
            <div style={{ display: "flex", flexDirection: "row" }}>
                <input value={c1} onChange={e => setC1(e.target.value)} type="text" placeholder='Точка начала...' className={mapstl.inp} />
                <input value={c2} onChange={e => setC2(e.target.value)} type="text" placeholder='Промежуточная точка...' className={mapstl.inp} />
                <input value={c3} onChange={e => setC3(e.target.value)} type="text" placeholder='Конечная точка...' className={mapstl.inp} />
                <button onClick={addRoute} className={mapstl.but}>Сохранить</button>
            </div>
        </YMaps>
    );
}

export default MapYa;