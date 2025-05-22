
import { useState } from "react";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import DataSourcesList from "@/components/data-sources/DataSourcesList";
import DataSourcesReliability from "@/components/data-sources/DataSourcesReliability";
import DataSourcesUpdateSchedule from "@/components/data-sources/DataSourcesUpdateSchedule";
import DataSourcesMethodology from "@/components/data-sources/DataSourcesMethodology";

const DataSources = () => {
  const [activeTab, setActiveTab] = useState("sources");

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Data Sources</h1>
        <p className="text-gray-600 mb-8">
          Our statistical analyses draw from authoritative government agencies, research institutions, and 
          non-profit organizations committed to accurate data collection and reporting.
        </p>

        <Tabs defaultValue="sources" value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="sources">Primary Sources</TabsTrigger>
            <TabsTrigger value="reliability">Data Reliability</TabsTrigger>
            <TabsTrigger value="updates">Update Schedule</TabsTrigger>
            <TabsTrigger value="methodology">Methodology</TabsTrigger>
          </TabsList>

          <TabsContent value="sources">
            <DataSourcesList />
          </TabsContent>

          <TabsContent value="reliability">
            <DataSourcesReliability />
          </TabsContent>

          <TabsContent value="updates">
            <DataSourcesUpdateSchedule />
          </TabsContent>

          <TabsContent value="methodology">
            <DataSourcesMethodology />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DataSources;
