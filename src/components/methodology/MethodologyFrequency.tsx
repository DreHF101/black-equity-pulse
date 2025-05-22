
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";

const MethodologyFrequency = () => {
  return (
    <Card>
      <CardContent className="pt-6">
        <h2 className="text-2xl font-bold mb-4">Update Frequency and Schedule</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Quarterly Updates</h3>
            <div className="flex items-start gap-3">
              <Calendar className="h-6 w-6 text-green-700 mt-1" />
              <div>
                <p className="mb-2">
                  Our plugin automatically performs quarterly updates to ensure that the statistics 
                  presented are current and reflective of the latest available data. These updates 
                  occur on the following schedule:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Q1 Update:</strong> Released by April 15th, covering January-March data</li>
                  <li><strong>Q2 Update:</strong> Released by July 15th, covering April-June data</li>
                  <li><strong>Q3 Update:</strong> Released by October 15th, covering July-September data</li>
                  <li><strong>Q4 Update:</strong> Released by January 15th, covering October-December data</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Data Release Considerations</h3>
            <p className="mb-2">
              It's important to note that the availability of updated statistics depends on the release 
              schedules of our primary data sources. Some key considerations:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Variable Release Schedules:</strong> Government agencies and research institutions 
                release data on different schedules. Some statistics (like unemployment rates) are updated 
                monthly, while others (like detailed demographic data) may only be updated annually.
              </li>
              <li>
                <strong>Lag in Official Data:</strong> There is often a delay between when data is collected 
                and when it is published by official sources. For instance, crime statistics for a given year 
                may not be published until several months into the following year.
              </li>
              <li>
                <strong>Latest Available Data:</strong> Our quarterly updates incorporate the most recent 
                data available at the time of the update. In our presentation, we clearly indicate the time 
                period that each statistic represents.
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Special Updates</h3>
            <p>
              In addition to our regular quarterly schedule, we perform special updates when:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Major Data Releases:</strong> When significant datasets (such as Census data) 
                are released outside our regular update schedule.
              </li>
              <li>
                <strong>Methodology Improvements:</strong> When we enhance our data collection or analysis 
                methodologies to provide more accurate or comprehensive statistics.
              </li>
              <li>
                <strong>Data Corrections:</strong> In the event that a primary source issues corrections 
                to previously published data that significantly impacts our presented statistics.
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Update Notifications</h3>
            <p>
              Users can opt in to receive notifications when new statistical updates are available,
              ensuring they always have access to the most current data for making informed decisions
              about investments and community initiatives.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MethodologyFrequency;
