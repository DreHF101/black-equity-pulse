
import { ChartData } from "./charts";

export interface Report {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  content?: string;
  charts?: ChartData[];
  tables?: any[];
  recommendations?: string[];
}

export interface ReportCategory {
  id: string;
  name: string;
}
