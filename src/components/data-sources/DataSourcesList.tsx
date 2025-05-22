
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface DataSource {
  name: string;
  organization: string;
  website: string;
  categories: string[];
  description: string;
}

const dataSources: DataSource[] = [
  {
    name: "American Community Survey",
    organization: "U.S. Census Bureau",
    website: "https://www.census.gov/programs-surveys/acs",
    categories: ["Education", "Employment", "Housing", "Income"],
    description: "The American Community Survey (ACS) provides vital information annually about the U.S. population, including demographic, social, economic, and housing characteristics."
  },
  {
    name: "National Crime Victimization Survey",
    organization: "Bureau of Justice Statistics",
    website: "https://bjs.ojp.gov/programs/ncvs",
    categories: ["Crime", "Justice"],
    description: "The NCVS is the nation's primary source of information on criminal victimization, providing data on incidents, victims, and consequences of crime."
  },
  {
    name: "Uniform Crime Reporting Program",
    organization: "Federal Bureau of Investigation",
    website: "https://www.fbi.gov/services/cjis/ucr",
    categories: ["Crime", "Justice"],
    description: "The UCR Program generates crime statistics for law enforcement administration, operation, and management, as well as to indicate fluctuations in crime levels."
  },
  {
    name: "National Health Interview Survey",
    organization: "Centers for Disease Control and Prevention",
    website: "https://www.cdc.gov/nchs/nhis/index.htm",
    categories: ["Health"],
    description: "The NHIS is the principal source of information on the health of the civilian noninstitutionalized population of the United States."
  },
  {
    name: "Current Population Survey",
    organization: "U.S. Census Bureau & Bureau of Labor Statistics",
    website: "https://www.census.gov/programs-surveys/cps.html",
    categories: ["Employment", "Income"],
    description: "The CPS is the primary source of labor force statistics for the U.S. population, providing comprehensive data on employment, unemployment, and related issues."
  },
  {
    name: "National Center for Education Statistics",
    organization: "U.S. Department of Education",
    website: "https://nces.ed.gov/",
    categories: ["Education"],
    description: "NCES collects and analyzes data related to education in the United States and other nations."
  },
  {
    name: "American Housing Survey",
    organization: "Department of Housing and Urban Development",
    website: "https://www.census.gov/programs-surveys/ahs.html",
    categories: ["Housing"],
    description: "The AHS provides current information on housing inventory, housing costs, and physical condition of homes in the United States."
  },
  {
    name: "State of Black America",
    organization: "National Urban League",
    website: "https://nul.org/state-of-black-america",
    categories: ["Education", "Employment", "Health", "Housing", "Income", "Justice"],
    description: "An annual report that assesses the conditions and experiences of Black Americans across various socioeconomic measures."
  },
  {
    name: "State of Working America Data Library",
    organization: "Economic Policy Institute",
    website: "https://www.epi.org/data/",
    categories: ["Employment", "Income"],
    description: "Provides data on income, mobility, wage gaps, and employment for working Americans."
  }
];

const DataSourcesList = () => {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Primary Data Sources</CardTitle>
          <CardDescription>
            Statistical data is collected from the following authoritative sources
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Source Name</TableHead>
                  <TableHead>Organization</TableHead>
                  <TableHead>Categories</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Website</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dataSources.map((source) => (
                  <TableRow key={source.name}>
                    <TableCell className="font-medium">{source.name}</TableCell>
                    <TableCell>{source.organization}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {source.categories.map((category) => (
                          <span 
                            key={category} 
                            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs">{source.description}</TableCell>
                    <TableCell>
                      <a 
                        href={source.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-blue-600 hover:text-blue-800"
                      >
                        Visit <ExternalLink className="ml-1 h-4 w-4" />
                      </a>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Additional Research Sources</CardTitle>
          <CardDescription>
            Supplementary academic and research resources that inform our analyses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4 list-disc pl-5">
            <li>
              <p className="font-medium">Pew Research Center</p>
              <p className="text-gray-600 mt-1">Nonpartisan research on social issues, public opinion, and demographic trends.</p>
              <a href="https://www.pewresearch.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm flex items-center mt-1">
                https://www.pewresearch.org <ExternalLink className="ml-1 h-3 w-3" />
              </a>
            </li>
            <li>
              <p className="font-medium">Brookings Institution</p>
              <p className="text-gray-600 mt-1">Research in economics, governance, foreign policy, and metropolitan policy.</p>
              <a href="https://www.brookings.edu" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm flex items-center mt-1">
                https://www.brookings.edu <ExternalLink className="ml-1 h-3 w-3" />
              </a>
            </li>
            <li>
              <p className="font-medium">Center for American Progress</p>
              <p className="text-gray-600 mt-1">Progressive research and advocacy organization focused on policy issues.</p>
              <a href="https://www.americanprogress.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm flex items-center mt-1">
                https://www.americanprogress.org <ExternalLink className="ml-1 h-3 w-3" />
              </a>
            </li>
            <li>
              <p className="font-medium">The Joint Center for Political and Economic Studies</p>
              <p className="text-gray-600 mt-1">Think tank focused on issues related to the Black community.</p>
              <a href="https://jointcenter.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm flex items-center mt-1">
                https://jointcenter.org <ExternalLink className="ml-1 h-3 w-3" />
              </a>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataSourcesList;
