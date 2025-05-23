
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewTab from "./tabs/OverviewTab";
import TeamTab from "./tabs/TeamTab";
import FinancialsTab from "./tabs/FinancialsTab";
import UpdatesTab from "./tabs/UpdatesTab";
import { Startup } from "@/types/investments";

interface StartupDetailsTabsProps {
  startup: Startup;
}

const StartupDetailsTabs = ({ startup }: StartupDetailsTabsProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <Tabs defaultValue="overview" onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full max-w-md grid-cols-4">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
        <TabsTrigger value="financials">Financials</TabsTrigger>
        <TabsTrigger value="updates">Updates</TabsTrigger>
      </TabsList>
      
      <TabsContent value="overview">
        <OverviewTab startup={startup} />
      </TabsContent>
      
      <TabsContent value="team">
        <TeamTab team={startup.team} />
      </TabsContent>
      
      <TabsContent value="financials">
        <FinancialsTab startup={startup} />
      </TabsContent>
      
      <TabsContent value="updates">
        <UpdatesTab updates={startup.updates} />
      </TabsContent>
    </Tabs>
  );
};

export default StartupDetailsTabs;
