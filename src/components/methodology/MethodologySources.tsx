
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const MethodologySources = () => {
  const sources = [
    {
      organization: "U.S. Census Bureau",
      website: "census.gov",
      dataProvided: "Demographics, Income, Housing, Education attainment",
      updateFrequency: "Annual/Decennial"
    },
    {
      organization: "Centers for Disease Control and Prevention (CDC)",
      website: "cdc.gov",
      dataProvided: "Health outcomes, Life expectancy, Maternal health",
      updateFrequency: "Annual"
    },
    {
      organization: "Federal Bureau of Investigation (FBI)",
      website: "fbi.gov",
      dataProvided: "Crime statistics, Arrest rates",
      updateFrequency: "Annual"
    },
    {
      organization: "Bureau of Justice Statistics",
      website: "bjs.ojp.gov",
      dataProvided: "Incarceration rates, Criminal justice system",
      updateFrequency: "Annual/Biennial"
    },
    {
      organization: "Department of Housing and Urban Development (HUD)",
      website: "hud.gov",
      dataProvided: "Housing affordability, Homeownership, Housing discrimination",
      updateFrequency: "Annual"
    },
    {
      organization: "Bureau of Labor Statistics",
      website: "bls.gov",
      dataProvided: "Employment, Unemployment, Wages, Occupations",
      updateFrequency: "Monthly/Quarterly/Annual"
    },
    {
      organization: "Department of Education",
      website: "ed.gov",
      dataProvided: "Educational achievement, School funding, College enrollment",
      updateFrequency: "Annual"
    },
    {
      organization: "Federal Reserve",
      website: "federalreserve.gov",
      dataProvided: "Wealth data, Financial assets, Debt burden",
      updateFrequency: "Triennial"
    },
    {
      organization: "Kaiser Family Foundation",
      website: "kff.org",
      dataProvided: "Health insurance coverage, Healthcare access",
      updateFrequency: "Annual"
    },
    {
      organization: "Economic Policy Institute",
      website: "epi.org",
      dataProvided: "Wage gaps, Income inequality, Economic analysis",
      updateFrequency: "Varies"
    }
  ];

  return (
    <Card>
      <CardContent className="pt-6">
        <h2 className="text-2xl font-bold mb-4">Primary Data Sources</h2>
        <p className="mb-6">
          We utilize data from credible government agencies, research institutions, and policy organizations
          to ensure the highest level of accuracy and reliability in our statistical analysis. Below are our
          primary data sources:
        </p>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Website</TableHead>
                <TableHead>Data Provided</TableHead>
                <TableHead>Update Frequency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sources.map((source, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{source.organization}</TableCell>
                  <TableCell>{source.website}</TableCell>
                  <TableCell>{source.dataProvided}</TableCell>
                  <TableCell>{source.updateFrequency}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-2">Additional Research Sources</h3>
          <p>
            In addition to these primary sources, we also draw from peer-reviewed academic 
            research, policy papers, and reports from organizations focused on racial equity 
            such as the Urban Institute, Brookings Institution, and the NAACP.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default MethodologySources;
