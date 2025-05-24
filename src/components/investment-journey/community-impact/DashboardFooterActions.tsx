
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Download, FileText } from "lucide-react";

interface DashboardFooterActionsProps {
  onBack: () => void;
  onDownloadReport: () => void;
}

const DashboardFooterActions = ({ onBack, onDownloadReport }: DashboardFooterActionsProps) => {
  return (
    <div className="flex justify-between items-center pt-6 border-t">
      <Button variant="outline" onClick={onBack}>
        Back to Tracker
      </Button>
      <div className="flex gap-4">
        <Button variant="outline" onClick={onDownloadReport}>
          <Download className="h-4 w-4 mr-2" />
          Download Report
        </Button>
        <Button className="bg-green-600 hover:bg-green-700" asChild>
          <Link to="/schedule-consultation">
            <FileText className="h-4 w-4 mr-2" />
            Schedule Consultation
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default DashboardFooterActions;
