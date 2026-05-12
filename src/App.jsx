import { useEffect, useState } from "react";

function App() {
    const [data, setData] = useState();
    const [date, setDate] = useState("20260504");
    const [loading, setLoading] = useState(false);

    async function getJoke(date){
        const newDate = date.replaceAll("-", "")
        console.log(newDate)
        const response = await fetch(`https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard?dates=${newDate}`)
        const data = await response.json();
        console.log(data)
        return data
        
    }

    useEffect(() => {
        async function updateJoke() {
            setLoading(true)
  
            const data = await getJoke(date)
            setData(data)
            setLoading(false)
        }
        updateJoke();
    },[date]);
 return (
    <div>
      <h1>Baseball</h1>

      <input type="date" onChange={(e) => {setDate(e.target.value)}} />
    
       <div>{JSON.stringify(data)}</div>
    </div>
  );

}
export default App;
 