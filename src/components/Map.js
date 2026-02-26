import React, { Component, createRef } from 'react';


import tt from "@tomtom-international/web-sdk-maps"
import {services} from "@tomtom-international/web-sdk-services"

import "@tomtom-international/web-sdk-maps/dist/maps.css"
import "../styles/map.css"


const API_KEY = "2Ciiq3Cxa9inkb0Ik0poNIISxvIwHOWF"
const Belarus = [ 27.552074, 53.901964]

export default class Maps extends Component{
    
    constructor(props){
        super(props);
        this.mapRef = createRef();

        this.state = {
            markers: []
        }
    }

    componentDidMount(){
        this.map = tt.map({
            key: API_KEY,
            container: this.mapRef.current,
            center: Belarus,
            zoom: 10
        });

        this.map.on("click", this.addMarker)
    }

    componentWillUnmount(){
        this.map.remove();
    }

    addMarker = (event)=>{
        const {markers} = this.state;
        
        if(markers.length < 2){
            const marker = new tt.Marker().setLngLat(event.lngLat).addTo(this.map);
            this.setState({markers: [...markers, marker]});
        }
    }

    calculateRoute = async (routeOptions, color) =>{
        try{
        const response = await services.calculateRoute(routeOptions)
        const geojson = response.toGeoJson()
        this.map.addLayer({
            id: color,
            type: "line",
            source:{
                type: "geojson",
                data: geojson
            },
            paint:{
                'line-color': color,
                'line-width': 6
            }
        })
    }catch(err){
        console.error(err)
    }
    }

    route = () => {
        const {markers} = this.state;
        if(markers.length < 2){
            return;
        }

        const key = API_KEY;
        const location = markers.map((marker) => marker.getLngLat());

        this.calculateRoute({
            key,
            location
        }, "green")

        this.calculateRoute({
            key,
            location,
            travelMode: 'truck',
            vehicleLoadType: 'otherHazmatExplosive',
            vehicleWeight: 8000
        },
        "red"   
    )
    }

    clear = () =>{
        const {markers} = this.state;

        markers.forEach((marker) => marker.remove());
        this.setState({markers: []});

        this.removeRoute("green")
        this.removeRoute("red")
    }

    removeRoute = (id) => {
        this.map.removeLayer(id);
        this.map.removeSource(id);
    }

    render(){
        return(
            <div>
                <div ref={this.mapRef} className="mapDiv">
                    <button onClick={this.route} className='routeButton'>Выстроить</button>
                    <button className='clearButton' onClick={this.clear}>Очистить</button>
                </div>
            </div>
        )
    }
}