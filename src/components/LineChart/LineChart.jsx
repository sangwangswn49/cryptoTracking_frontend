import React, { useEffect, useState } from 'react'
import Chart from 'react-google-charts'


const LineChart = ({historyData}) => {

    const [data, setData] = useState([["Date", "Price"]]);

    useEffect(()=>{
        let dataCopy = [["Date", "Price"]];
        
        if (historyData.prices){
            historyData.prices.map((item)=>{
                dataCopy.push([`${new Date(item[0]).toLocaleDateString().slice(0,-5)}`, item[1]])
            })
            setData(dataCopy);
        }

    },[historyData])

  return (
    <Chart chartType='LineChart' data={data} height="100%" legendToggle></Chart>
  )
}

export default LineChart
