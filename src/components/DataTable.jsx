import React, { useMemo } from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { formatDate } from "../util";

export default function StickyHeadTable({ buoyData, title, updateCharts }) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const dates = useMemo(() => {
    return Object.keys(buoyData);
  }, [buoyData]);

  const columns = useMemo(() => {
    if (!buoyData) return [];
    const metricProps = Object.keys(buoyData[dates[0]]);
    const headers = [];
    metricProps.forEach((key) =>
      headers.push({
        id: key,
        label: key,
        align: "right",
        minWidth: 50,
        onClick: () => updateCharts(key),
      })
    );
    return headers;
  }, [buoyData, dates, updateCharts]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <Paper sx={{ width: "100%", overflow: "hidden", marginTop: "24px" }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              <TableCell align="left" style={{ minWidth: 100 }}>
                {title}
              </TableCell>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                  onClick={column.onClick}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {dates
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((date) => {
                return (
                  <TableRow hover key={date}>
                    <TableCell>{formatDate(date)}</TableCell>
                    {columns.map((column) => {
                      const value = buoyData[date][column.id];
                      return (
                        <TableCell key={column.id} align={column.align}>
                          {value}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={dates.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
