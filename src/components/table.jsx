import React, { useState, useMemo } from "react";
import Chart from "./Chart";
import tableData from "../data/tableData";


const colors = {
    default: '#f5f5f5',
    currentDay: '#edf8ff',
    green: '#edf7e9',
    red: '#ffe8e8'
};

const percent = (value) => {
    const abs = Math.abs(value);
    const sign = value < 0 ? '-' : '';
    return `${sign}${abs}%`;
}

function Table() {
    const [selectRowIndex, setSelectRowIndex] = React.useState(null);

    const chartData = useMemo(() => {
        if(selectRowIndex === null) return null;
        const row = tableData[selectRowIndex];
        return [row.текущий, row.вчера, row.этотДеньНедели];
    }, [selectRowIndex]);

    const chartTitle = selectRowIndex !== null ? tableData[selectRowIndex].показатель : '';

    const handleRowClick = (index) => {
        setSelectRowIndex(index === selectRowIndex ? null : index);
    };


    return (
        <div style={{ maxWidth: 900, margin: 'auto', padding: 16 }}>
            <table>
                <thead>
                    <tr>
                        <th>Показатель</th>
                        <th>Текущий день</th>
                        <th>Вчера</th>
                        <th>Этот день недели</th>
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((row, index) => {
                        const yesterdayPercent = row.вчераЗначение;

                        const yesterdayBgColor =
                                yesterdayPercent > 0
                                    ? colors.green
                                    : yesterdayPercent < 0
                                    ? colors.red
                                    : colors.default;

                        const isSelected = selectRowIndex === index;

                        return (
                            <React.Fragment key={index}>
                            <tr 
                            
                            onClick={() => handleRowClick(index)}
                            style={{
                                backgroundColor: selectRowIndex === index ? colors.currentDay : 'transparent',
                                cursor: 'pointer',
                            }}>
                                <td>{row.показатель}</td>

                                <td
                                    style={{
                                       
                                        backgroundColor: colors.currentDay,
                                        textAlign: 'right',
                                        userSelect: 'none',
                                    }}
                                > <tr
                                style={{ 
                                   display: 'flex',
                                   justifyContent: 'flex-end',
                                   alignItems: 'center',
                                }}
                                ><td
                                style={{ 
                                    width: '50%',
                                    padding: '0',
                                    textAlign: 'right',
                                    backgroundColor: 'transparent',
                                    border: 'none',
                                    margin: 'auto'
                                }}
                                >{row.текущий.toLocaleString('ru-RU')}</td></tr>
                                    
                                </td>
                                <td
                                    style={{
                                        backgroundColor: yesterdayBgColor,
                                        textAlign: 'right',
                                        userSelect: 'none',
                                        whiteSpace: 'nowrap',
                                    }}
                                ><tr
                                style={{ 
                                   display: 'flex',
                                   justifyContent: 'flex-end',
                                   alignItems: 'center',
                                }}
                                ><td
                                style={{ 
                                    padding: '0',
                                    width: '100%',
                                    textAlign: 'right',
                                    backgroundColor: 'transparent',
                                    border: 'none',
                                }}
                                >{row.вчера.toLocaleString('ru-RU')}</td><td
                                 style={{ 
                                    padding: '0',
                                    width: '100%',
                                    textAlign: 'right',
                                    backgroundColor: 'transparent',
                                    border: 'none',
                                    color: yesterdayPercent > 0 ? 'green' : yesterdayPercent < 0 ? 'red' : 'green',
                                }}
                                > {percent(yesterdayPercent)}</td></tr></td>
                                <td
                                    style={{
                                        textAlign: 'right',
                                        userSelect: 'none',
                                        whiteSpace: 'nowrap',
                                    }}
                                >{row.этотДеньНедели.toLocaleString('ru-RU')}</td>

                            </tr>
                            {isSelected && (
                                <tr>
                                    <td colSpan="4" style={{ background: '#fafafa' }}>
                                    <div style={{ marginTop: 16 }}>
                                        <Chart
                                        data={[row.текущий, row.вчера, row.этотДеньНедели]}
                                        title={row.показатель}
                                        />
                                    </div>
                                    </td>
                                </tr>
                                )}
                            </React.Fragment>
                        );
                    })
                   }

                </tbody>
            </table>

        </div>
    )
}

export default Table;