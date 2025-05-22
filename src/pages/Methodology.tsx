
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import MethodologySources from "@/components/methodology/MethodologySources";
import MethodologyApproach from "@/components/methodology/MethodologyApproach";
import MethodologyFrequency from "@/components/methodology/MethodologyFrequency";
import MethodologyDataCollection from "@/components/methodology/MethodologyDataCollection";

const Methodology = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Methodology</h1>
      <p className="text-lg mb-8">
        Our methodology for collecting, analyzing, and presenting statistics on the Black community
        is designed to provide accurate, comprehensive, and actionable insights that can drive
        informed decisions, investments, and policy changes.
      </p>

      <Tabs defaultValue="approach" className="w-full">
        <TabsList className="grid grid-cols-4 mb-8">
          <TabsTrigger value="approach">Our Approach</TabsTrigger>
          <TabsTrigger value="sources">Data Sources</TabsTrigger>
          <TabsTrigger value="collection">Data Collection</TabsTrigger>
          <TabsTrigger value="frequency">Update Frequency</TabsTrigger>
        </TabsList>

        <TabsContent value="approach">
          <MethodologyApproach />
        </TabsContent>

        <TabsContent value="sources">
          <MethodologySources />
        </TabsContent>

        <TabsContent value="collection">
          <MethodologyDataCollection />
        </TabsContent>

        <TabsContent value="frequency">
          <MethodologyFrequency />
        </TabsContent>
      </Tabs>

      <Separator className="my-10" />

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Our Mission</CardTitle>
          <CardDescription>
            Flipping the Black-White Wealth Gap by 2040
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            Our mission is to build a revolutionary platform focused on empowering Black people to invest
            and circulate wealth within the Black community. This WordPress plugin serves as a 
            comprehensive statistical analysis tool providing insights on key areas that impact
            economic outcomes.
          </p>
          <p className="mb-4">
            By providing accurate, up-to-date statistics on Education, Employment, Housing, Crime, Income,
            Health, Wealth, and Demographics, we aim to equip the Black community with the knowledge
            needed to make informed financial decisions and investment opportunities.
          </p>
          <p>
            Through education, crowdfunding, equity investment opportunities, and data-driven insights,
            we are working toward flipping the Black-White wealth gap by 2040 - creating a more
            equitable economic future for generations to come.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Methodology;
