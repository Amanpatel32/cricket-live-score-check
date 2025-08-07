import { FaSearch } from "react-icons/fa";
import React, { useEffect, useState } from 'react';

export default function Cricket() {
  const [data, setData] = useState([]);
  const [inputData, setInputData] = useState("");
  const [searchData, setSearchData] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleInput = (e) => {
    setInputData(e.target.value);
  }

  const handleBtn = () => {
    setSearchData(inputData);
  }

  const getData = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://api.cricapi.com/v1/cricScore?apikey=57803035-fc14-4b2c-a445-8d64f75ff088");
      const apiData = await response.json();
      console.log("Match Data:", apiData);

      if (apiData && apiData.data) {
        setData(apiData.data);
      } else {
        setData([]);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError(error.message);
      setLoading(false);
      setData([]);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  const filteredData = data.filter(match => {
    if (!match) return false;

    const matchesSearch = searchData === "" ||
      (match.series && match.series.toLowerCase().includes(searchData.toLowerCase()));

    return matchesSearch;
  });

  if (loading) {
    return (
      <div className="main-container">
        <div className="heading">
          <h1>Loading match details...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="main-container">
        <div className="heading">
          <h1>Error: {error}</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="main-container">
      <div className="searchbar">
        <input
          type="text"
          placeholder='search match,series'
          value={inputData}
          onChange={handleInput}
        />
        <FaSearch className="search-icon" />
        <button onClick={handleBtn}>Search</button>
      </div>

      <div className="heading">
        <h1>Live Match Details</h1>
      </div>

      <div className="match-container">
        {filteredData && filteredData.length > 0 ? (
          filteredData.map((CurVal, index) => {
            return (
              <div key={index} className="match-card">
                <h2>{CurVal.series}</h2>
                <h3>{CurVal.MatchType}</h3>
                <div className="img">
                  <div>
                    <img
                      src={CurVal.t1img}
                      alt={`${CurVal.t1} team logo`}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/50x50?text=Team1';
                      }}
                    />
                  </div>
                  <div>
                    <img
                      src={CurVal.t2img}
                      alt={`${CurVal.t2} team logo`}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/50x50?text=Team2';
                      }}
                    />
                  </div>
                </div>
                <p className="status">Current status:</p>
                <p className="status">{CurVal.status}</p>
              </div>
            );
          })
        ) : (
          <h1>Data not found</h1>
        )}
      </div>
    </div>
  );
}
