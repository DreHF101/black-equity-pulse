
export interface ChartData {
  id: string;
  title: string;
  description: string;
  type: "bar" | "line" | "pie";
  data: {
    labels: string[];
    datasets: {
      name: string;
      data: number[];
    }[];
  };
}
