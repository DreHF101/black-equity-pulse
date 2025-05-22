
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

// Data reliability metrics
const reliabilityMetrics = [
  {
    category: "Census Bureau",
    accuracy: 95,
    completeness: 92,
    consistency: 94,
    timeliness: 85
  },
  {
    category: "Bureau of Justice Statistics",
    accuracy: 87,
    completeness: 82,
    consistency: 90,
    timeliness: 78
  },
  {
    category: "CDC",
    accuracy: 93,
    completeness: 88,
    consistency: 91,
    timeliness: 82
  },
  {
    category: "Dept of Education",
    accuracy: 89,
    completeness: 85,
    consistency: 88,
    timeliness: 80
  },
  {
    category: "Labor Statistics",
    accuracy: 92,
    completeness: 86,
    consistency: 89,
    timeliness: 84
  }
];

const dataCoverageByRace = [
  { name: "Comprehensive", value: 68 },
  { name: "Limited", value: 22 },
  { name: "Inadequate", value: 10 }
];

const COLORS = ["#16a34a", "#fbbf24", "#ef4444"];

const DataSourcesReliability = () => {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Data Quality Assessment</CardTitle>
          <CardDescription>
            Evaluation of our data sources across key reliability metrics
          </CardDescription>
        </CardHeader>
        <CardContent className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={reliabilityMetrics}
              margin={{ top: 20, right: 30, left: 20, bottom: 70 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="category" 
                angle={-45} 
                textAnchor="end" 
                height={70} 
                tick={{ fill: '#666', fontSize: 12 }}
              />
              <YAxis 
                domain={[0, 100]}
                tick={{ fill: '#666' }}
                label={{ value: 'Score (%)', angle: -90, position: 'insideLeft', offset: 0 }}
              />
              <Tooltip 
                formatter={(value) => [`${value}%`, '']}
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #e5e5e5',
                  borderRadius: '4px'
                }}
              />
              <Legend verticalAlign="top" height={36} />
              <Bar name="Accuracy" dataKey="accuracy" fill="#16a34a" />
              <Bar name="Completeness" dataKey="completeness" fill="#3b82f6" />
              <Bar name="Consistency" dataKey="consistency" fill="#8b5cf6" />
              <Bar name="Timeliness" dataKey="timeliness" fill="#f97316" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Data Coverage of Black Population</CardTitle>
            <CardDescription>
              Assessment of statistical representation for the Black community
            </CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataCoverageByRace}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {dataCoverageByRace.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Reliability Considerations</CardTitle>
            <CardDescription>
              Important factors when interpreting our statistical analyses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 list-disc pl-5">
              <li className="text-gray-700">
                <span className="font-medium">Sampling Limitations:</span> Some surveys have smaller sample sizes for minority populations, which can affect statistical significance.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Geographic Coverage:</span> Data may not adequately represent all geographic areas where Black communities live.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Reporting Bias:</span> Issues like underreporting of incidents in crime statistics can skew results.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Intersectionality:</span> Data may not capture the complexity of overlapping identities (race, gender, class, etc.).
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Historical Context:</span> Some data points require historical context for proper interpretation.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Classification Inconsistency:</span> Racial classification methods may vary between data sources.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DataSourcesReliability;
