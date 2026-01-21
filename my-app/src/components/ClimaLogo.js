import temp from "../temp.png"


export default function ClimaLogo(props) {

    return (
        <>
            <div id="weather_wrapper">
                <div class="weatherCard">
                    <div class="currentTemp">
                        <span class="temp">{props.temp.toFixed(1)}&deg;</span>
                    </div>
                    <div class="currentWeather">
                        <img src={temp} class="imga" alt="tempLogo"></img>
                        <div class="info">
                            <span>Max {props.maxTemp.toFixed(1)} </span>
                            <span>Min {props.minTemp.toFixed(1)} </span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}