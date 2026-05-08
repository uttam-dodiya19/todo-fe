import { Doughnut } from "react-chartjs-2";

interface IDougnutChartProps {
  data: {
    labels: string[];
    datasets: {
      data: number[];
      backgroundColor: string[];
      borderColor: string[];
      borderWidth: number;
    }[];
  };
  options?: {
    maintainAspectRatio: boolean;
  };
}

export const DougnutChart = ({ data, options }: IDougnutChartProps) => {
  return <Doughnut data={data} options={options} />;
};
