import React, { useCallback, useEffect, useState } from "react";
import { Button } from "@mui/material";
import DataTable from "./DataTable";
import axios from "axios";
import BasicScatter from "./BasicScatterChart";
import ButtonBar from "./ButtonBar";
import BasicLineChart from "./BasicLineChart";

const Main = () => {
  const [elNinoData, setElNinoData] = useState([]);
  const [laNinaData, setLaNinaData] = useState([]);
  const [currentData, setCurrentData] = useState([]);
  const [scatterChartData, setScatterChartData] = useState({});
  const [lineChartData, setLineChartData] = useState({});
  const [showScatter, setShowScatter] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3000/buoyDataRequestLaNina")
      .then((data) => setLaNinaData(data.data));
  }, []);
  useEffect(() => {
    axios
      .get("http://localhost:3000/buoyDataRequestElNino")
      .then((data) => setElNinoData(data.data));
  }, []);
  useEffect(() => {
    axios
      .get("http://localhost:3000/buoyDataRequestCurrent")
      .then((data) => setCurrentData(data.data));
  }, []);

  const updateCharts = useCallback(
    (key) => {
      const elDates = Object.keys(elNinoData);
      const chartDataEN = elDates.map((d, i) => ({
        date: i,
        qty:
          elNinoData[d][key] === "-9.999" || elNinoData[d][key] === "-99.9"
            ? null
            : elNinoData[d][key],
        id: d,
      }));
      const filteredChartDataEN = chartDataEN.filter((e) => e.qty);
      const laDates = Object.keys(laNinaData);
      const chartDataLN = laDates.map((d, i) => ({
        date: i,
        qty:
          laNinaData[d][key] === "-9.999" || laNinaData[d][key] === "-99.9"
            ? null
            : laNinaData[d][key],
        id: d,
      }));
      const filteredChartDataLN = chartDataLN.filter((e) => e.qty);
      const cDates = Object.keys(currentData);
      const chartDataC = cDates.map((d, i) => ({
        date: i,
        qty:
          currentData[d][key] === "-9.999" || currentData[d][key] === "-99.9"
            ? null
            : currentData[d][key],
        id: d,
      }));
      const filteredChartDataC = chartDataC.filter((e) => e.qty);
      setScatterChartData({
        key,
        title: `Combined ${key} Data`,
        data: [
          { label: "La Nina", data: filteredChartDataLN },
          { label: "Current", data: filteredChartDataC },
          { label: "El Nino", data: filteredChartDataEN },
        ],
        dates: elDates.map((d) => d.substring(4)),
      });
      setLineChartData({
        key,
        title: `Combined ${key} Data`,
        data: elDates.map((d, i) => ({
          date: i,
          ln: chartDataLN[i]?.qty ? Number(chartDataLN[i].qty) : null,
          en: chartDataEN[i]?.qty ? Number(chartDataEN[i].qty) : null,
          c: chartDataC[i]?.qty ? Number(chartDataC[i].qty) : null,
        })),
        dates: elDates.map((d) => d.substring(4)),
      });
    },
    [currentData, elNinoData, laNinaData, setScatterChartData]
  );
  return (
    <div
      style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
    >
      <ButtonBar updateCharts={updateCharts} />
      {Object.keys(scatterChartData).length > 0 && showScatter && (
        <BasicScatter chartData={scatterChartData} />
      )}
      {Object.keys(lineChartData).length > 0 && !showScatter && (
        <BasicLineChart chartData={lineChartData} />
      )}
      {Object.keys(lineChartData).length > 0 && (
        <Button
          style={{ margin: "24px" }}
          onClick={() => setShowScatter(!showScatter)}
          variant="contained"
        >
          {showScatter ? "Show Line Chart" : "Show Scatter Chart"}
        </Button>
      )}
      {Object.keys(elNinoData).length > 0 && (
        <DataTable
          buoyData={elNinoData}
          title={"El Nino Data"}
          updateCharts={updateCharts}
        />
      )}
      {Object.keys(laNinaData).length > 0 && (
        <DataTable
          buoyData={laNinaData}
          title={"La Nina Data"}
          updateCharts={updateCharts}
        />
      )}
      {Object.keys(currentData).length > 0 && (
        <DataTable
          buoyData={currentData}
          title={"Current Data"}
          updateCharts={updateCharts}
        />
      )}
    </div>
  );
};

export default Main;
