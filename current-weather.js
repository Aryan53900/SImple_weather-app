import "./current-weather.css"

const CurrentWeather = () => {
    return (
        <div classname="weather">
            <div classname="top">
                <div>
                    <p classname="city" >Jaipur</p>
                    <p classname="Discription">summer</p>
                </div>
                <img alt="weather" classname="weather-icon" src="src/icons/01d.png" />
            </div>
        </div>
    );
}

export default CurrentWeather;