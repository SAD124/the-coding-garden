import { useState } from "react";

const Weather = () => {
  const [city, setCity] = useState("");
  const [wDetails, setWdetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const getData = (e) => {
    e.preventDefault();
    if (!city) return alert("Please enter a city name!");

    setIsLoading(true);
    setError("");
    setWdetails(null);

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=751d66e130befad396405dc13796a57c&units=metric`
    )
      .then((res) => res.json())
      .then((finalRes) => {
        setIsLoading(false);

        if (finalRes.cod === 200) {
          setWdetails(finalRes);
        } else {
          setError("City not found!");
        }
      })
      .catch(() => {
        setIsLoading(false);
        setError("Something went wrong!");
      });

    setCity("");
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#4aacb1] to-[#1d4a6b] flex justify-center items-center px-4">
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-lg text-center w-full max-w-md">
        <h1 className="text-3xl font-bold text-white mb-6">🌤️ Weather App</h1>

        {/* ====== Input Form ====== */}
        <form onSubmit={getData} className="flex justify-center mb-6">
            <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-[70%] p-3 rounded-l-md bg-white/70 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1d4a6b] text-gray-800 placeholder-gray-500 shadow-sm"
                placeholder="Enter city name..."
            />
          <button
            type="submit"
            className="bg-[#1d4a6b] text-white font-semibold px-5 rounded-r-md hover:bg-[#163b56] transition-all cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* ====== Loading GIF ====== */}
        {isLoading && (
          <img
            src="https://cdn.pixabay.com/animation/2023/10/08/03/19/03-19-26-213_512.gif"
            alt="Loading"
            width={80}
            className="mx-auto mb-4"
          />
        )}

        {/* ====== Weather Details ====== */}
        {error && <p className="text-red-700 font-medium">{error}</p>}

        {wDetails && (
          <div className="bg-white rounded-lg p-5 shadow-md mt-4">
            <h3 className="font-bold text-2xl text-gray-800">
              {wDetails.name}, <span>{wDetails.sys.country}</span>
            </h3>

            <div className="flex flex-col items-center mt-4">
              <img
                src={`https://openweathermap.org/img/w/${wDetails.weather[0].icon}.png`}
                alt="Weather Icon"
                className="w-20"
              />
              <h2 className="text-4xl font-semibold text-[#1d4a6b]">
                {wDetails.main.temp}°C
              </h2>
              <p className="capitalize text-gray-600 mt-1">
                {wDetails.weather[0].description}
              </p>
            </div>

            <div className="flex justify-between mt-5 text-gray-700 font-medium">
              <p>💨 Wind: {wDetails.wind.speed} m/s</p>
              <p>💧 Humidity: {wDetails.main.humidity}%</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
