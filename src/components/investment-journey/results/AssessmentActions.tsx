
import { Button } from "@/components/ui/button";
import { Download, Share2, FileText } from "lucide-react";
import { toast } from "sonner";

interface AssessmentActionsProps {
  onClose?: () => void;
  handleDownloadPDF: () => void;
  handleShare: () => void;
}

const AssessmentActions = ({ onClose, handleDownloadPDF, handleShare }: AssessmentActionsProps) => {
  return (
    <div className="flex flex-col sm:flex-row justify-center gap-4">
      <Button onClick={handleDownloadPDF} className="bg-green-700 hover:bg-green-800">
        <Download className="mr-2 h-4 w-4" />
        Download Full Report (PDF)
      </Button>
      <Button variant="outline" onClick={handleShare}>
        <Share2 className="mr-2 h-4 w-4" />
        Share Results
      </Button>
      {onClose && (
        <Button variant="outline" onClick={onClose}>
          <FileText className="mr-2 h-4 w-4" />
          View Recommendations
        </Button>
      )}
    </div>
  );
};

export default AssessmentActions;
