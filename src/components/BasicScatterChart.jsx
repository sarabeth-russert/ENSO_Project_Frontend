import { Button, Typography } from "@mui/material";
import { ScatterChart } from "@mui/x-charts/ScatterChart";

// I have hard coded the number of dates in if we want this to be dynamic it will need to be updated

export default function BasicScatter({ chartData }) {
  const formatDataString = (v) => {
    if (v > chartData.dates.length) return "05/01";
    const date = chartData.dates[v].split("");
    // console.log(chartData.dates.length);
    return `${date[0]}${date[1]}/${date[2]}${date[3]}`;
  };
  return (
    <div
      style={{
        width: "100%",
        padding: "16px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Typography variant="h6" align="center">
        {chartData.title}
      </Typography>
      <ScatterChart
        height={600}
        width={1000}
        grid={{ horizontal: true, vertical: true }}
        xAxis={[{ label: "Date", valueFormatter: (v) => formatDataString(v) }]}
        yAxis={[{ label: chartData.key }]}
        series={chartData.data.map((type) => ({
          id: type.label,
          label: type.label,
          data: type.data.map((v) => ({ x: v.date, y: v.qty, id: v.id })),
        }))}
      ></ScatterChart>
    </div>
  );
}
