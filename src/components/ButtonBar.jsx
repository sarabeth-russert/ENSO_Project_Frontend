import React from "react";
import { Button, ButtonGroup } from "@mui/material";
const ButtonBar = ({ updateCharts }) => {
  return (
    <div style={{ marginTop: "16px", width: "100%" }}>
      <ButtonGroup fullWidth>
        <Button
          onClick={() => updateCharts("WSPD")}
          variant="contained"
          color="secondary"
        >
          WSPD
        </Button>
        <Button
          onClick={() => updateCharts("WDIR")}
          variant="contained"
          color="secondary"
        >
          WDIR
        </Button>
        <Button
          onClick={() => updateCharts("AIRT")}
          variant="contained"
          color="secondary"
        >
          AIRT
        </Button>
        <Button
          onClick={() => updateCharts("SST")}
          variant="contained"
          color="secondary"
        >
          SST
        </Button>
        <Button
          onClick={() => updateCharts("RH")}
          variant="contained"
          color="secondary"
        >
          RH
        </Button>
        <Button
          onClick={() => updateCharts("SSS")}
          variant="contained"
          color="secondary"
        >
          SSS
        </Button>
        <Button
          onClick={() => updateCharts("SST50")}
          variant="contained"
          color="secondary"
        >
          SST50
        </Button>
        <Button
          onClick={() => updateCharts("SST100")}
          variant="contained"
          color="secondary"
        >
          SST100
        </Button>
        <Button
          onClick={() => updateCharts("SST200")}
          variant="contained"
          color="secondary"
        >
          SST200
        </Button>
      </ButtonGroup>
    </div>
  );
};

export default ButtonBar;
