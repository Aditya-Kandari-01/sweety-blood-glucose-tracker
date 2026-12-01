import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import "./MonthlyGlucoseChart.css";

const TIME_SLOT_ORDER = {
  Morning: 1,
  "After breakfast": 2,
  "After lunch": 3,
  "After dinner": 4,
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  const reading = payload[0].payload;

  return (
    <div className="chart-tooltip">
      <strong>{reading.readingDate}</strong>
      <p>{reading.timeSlot}</p>
      <strong>{reading.value} mg/dL</strong>
    </div>
  );
};

const MonthlyGlucoseChart = ({ readings, selectedDate }) => {
  const selectedMonth = selectedDate.slice(0, 7);

  const chartData = readings
    .filter((reading) => {
      const date = String(reading.reading_date).slice(0, 10);

      return (
        date.startsWith(selectedMonth) &&
        Number.isFinite(Number(reading.value))
      );
    })
    .map((reading) => {
      const date = String(reading.reading_date).slice(0, 10);

      return {
        readingDate: date,
        dateLabel: date.slice(8, 10) + " " +
          new Date(`${date}T00:00:00`).toLocaleString("en", {
            month: "short",
          }),
        timeSlot: reading.time_slot,
        value: Number(reading.value),
      };
    })
    .sort((a, b) => {
      const dateDifference = a.readingDate.localeCompare(b.readingDate);

      if (dateDifference !== 0) return dateDifference;

      return (
        (TIME_SLOT_ORDER[a.timeSlot] || 0) -
        (TIME_SLOT_ORDER[b.timeSlot] || 0)
      );
    });

  return (
    <section className="monthly-chart-section">
      <h2>Monthly Glucose Trend</h2>
      <p>Glucose readings for {selectedMonth}</p>

      {chartData.length === 0 ? (
        <p className="chart-empty">
          No glucose readings available for this month.
        </p>
      ) : (
        <div className="monthly-chart-container">
          
      <ResponsiveContainer width="100%" height={320}>
        <LineChart
          data={chartData}
          margin={{ top: 15, right: 20, left: 10, bottom: 30 }}
        >
          <CartesianGrid
            stroke="#edf2ee"
            strokeDasharray="4 4"
            vertical={false}
          />

          <XAxis
            dataKey="dateLabel"
            angle={-35}
            textAnchor="end"
            interval="preserveStartEnd"
            height={55}
            tick={{ fill: "#718078", fontSize: 11 }}
            axisLine={{ stroke: "#e4ece7" }}
            tickLine={false}
          />

          <YAxis
            domain={["auto", "auto"]}
            tick={{ fill: "#718078", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={55}
          />

          <Tooltip content={<CustomTooltip />} />

          <Line
            type="monotone"
            dataKey="value"
            stroke="#16845b"
            strokeWidth={3}
            dot={{
              r: 4,
              fill: "#ffffff",
              stroke: "#16845b",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 7,
              fill: "#16845b",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            name="Glucose"
          />
        </LineChart>
      </ResponsiveContainer>

        </div>
      )}
    </section>
  );
};

export default MonthlyGlucoseChart;