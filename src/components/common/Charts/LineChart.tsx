import { Line } from "react-chartjs-2";

interface ILineChartProps {
  data: {
    labels: string[];
    datasets: {
      fill: boolean;
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
      tension: number;
    }[];
  };
  options?: {
    responsive: boolean;
    plugins: {
      legend: {
        display: boolean;
      };
    };
    scales: {
      y: {
        display: boolean;
      };
      x: {
        grid: {
          display: boolean;
        };
        ticks: {
          color: string;
        };
      };
    };
  };
}

export const LineChart = ({ data, options }: ILineChartProps) => {
  return <Line data={data} options={options} />;
};
