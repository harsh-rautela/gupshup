import React from 'react'
import {Line,Doughnut} from "react-chartjs-2"
import {CategoryScale, Chart as ChartJS,Tooltip,Filler,LinearScale,PointElement,LineElement,ArcElement,Legend, plugins, scales} from "chart.js"
import { LabelSharp } from '@mui/icons-material'
import {getLastSevenDays} from "../../lib/features"
ChartJS.register(CategoryScale,Tooltip,Filler,LinearScale,PointElement,LineElement,ArcElement,Legend);
const labelsof = getLastSevenDays()
const lineChartOptions ={
    responsive: "true",
    plugins: {
        legend: {
            display:false,
        },
        title: {
            display: false,
        },
    },
    scales: {
        x: {
            grid: {
                display: false,
            },
        },
        y: {
            beginAtZero: true,
            grid: {
                display: false,
            },
        }
    }
};
const doughnutChartOptions ={
    responsive: "true",
    plugins: {
        legend: {
            display:false,
        },
        title: {
            display: false,
        },
    },
    cutout: 120,
};
const LineChart = ({value=[]}) => {
    const data = {
       labels:labelsof ,
       datasets:[{
        data:value,
        label: "Revenue",
        fill: false,
        backgroundColor: "rgba(75,192,192,0.2)",
        borderColor: "rgba(75,192,192,1)"
       }],
    }
  return (
    <Line data={data} options={lineChartOptions}></Line>
  )
}
const DoughnutChart = ({value=[],labels=[]}) => {
    const data = {
       labels ,
       datasets:[{
        data:value,
        label: "Total chats vs Group Chats",
        backgroundColor: "rgba(75,192,192,0.2),rgba(151, 10, 10, 0.2)",
        borderColor: ["rgba(75,192,192,0.2)","rgba(11, 116, 116, 0.2)"],
        offset: 40
       }],
    }
  return (
    
    <Doughnut data={data} options={doughnutChartOptions} style={{
        zIndex: "10"
    }}></Doughnut>
  )
}

export {LineChart, DoughnutChart};