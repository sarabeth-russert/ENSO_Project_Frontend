import { useEffect, useState } from "react";
import { LineChart } from "@mui/x-charts/LineChart";
import { Button, Typography } from "@mui/material";

export default function BasicLineChart({ chartData }) {
  const [chartDataFiltered, setChartDataFiltered] = useState(chartData.data);
  const [isReduced, setIsReduced] = useState(false);

  const formatDataString = (v) => {
    if (v > chartData.dates.length) return "05/01";
    const date = chartData.dates[v].split("");
    return `${date[0]}${date[1]}/${date[2]}${date[3]}`;
  };

  useEffect(() => {
    console.log("in useEffect");
    if (!isReduced) {
      setChartDataFiltered(chartData.data);
      console.log("not reduced");
    } else {
      console.log("reduced");
      setChartDataFiltered(chartData.data.filter((e, i) => i % 5 === 0));
    }
  }, [chartData, isReduced]);

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexWrap: "wrap",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography variant="h6" align="center" width={"100%"}>
        {chartData.title}
      </Typography>
      <LineChart
        dataset={chartDataFiltered}
        xAxis={[
          {
            dataKey: "date",
            label: "Date",
            valueFormatter: (v) => formatDataString(v),
          },
        ]}
        yAxis={[{ label: chartData.key }]}
        height={600}
        width={1000}
        series={[
          { id: "La Nina", label: "La Nina", dataKey: "ln", showMark: false },

          { id: "Current", label: "Current", dataKey: "c", showMark: false },
          { id: "El Nino", label: "El Nino", dataKey: "en", showMark: false },
        ]}
      />
      <Button
        onClick={() => setIsReduced(!isReduced)}
        variant="contained"
        color="secondary"
      >
        {isReduced ? "Show Full Data Set" : "Reduce Noise"}
      </Button>
    </div>
  );
}
