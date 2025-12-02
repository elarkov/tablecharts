import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { type } from "@testing-library/user-event/dist/type";

function Chart ({data, title}) {
    if(!data) return null;

    const options = {
        chart: { type: 'line' },
        title: { text: title || 'Chart' },
        xAxis: {
            categories: ['Текущий день', 'Вчера', 'Этот день недели'],
        },
        yAxis: {
            title: { text: 'Значение' },
        },
        series: [
            {
                name: title,
                data: data,
            },
        ],
        credits: { enabled: false },
    };

    return <HighchartsReact highcharts={Highcharts} options={options} />;

}

export default Chart;