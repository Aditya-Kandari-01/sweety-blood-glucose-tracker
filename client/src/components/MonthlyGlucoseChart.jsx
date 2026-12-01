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
              margin={{ top: 15, right: 20, left: 5, bottom: 35 }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="dateLabel"
                angle={-35}
                textAnchor="end"
                interval="preserveStartEnd"
                height={55}
              />

              <YAxis
                domain={["auto", "auto"]}
                label={{
                  value: "Glucose (mg/dL)",
                  angle: -90,
                  position: "insideLeft",
                }}
              />

              <Tooltip content={<CustomTooltip />} />

              <Line
                type="linear"
                dataKey="value"
                stroke="#2563eb"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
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