
import { toast } from "sonner";

export const downloadAssessmentPDF = () => {
  toast.success("Assessment report download started", {
    description: "Your personal investment profile is being downloaded"
  });
  
  // In a real implementation, this would generate a PDF using a library like jsPDF
  // For now we'll simulate the download process
  setTimeout(() => {
    const element = document.createElement("a");
    element.setAttribute("href", "data:text/plain;charset=utf-8,");
    element.setAttribute("download", "investment-assessment-report.pdf");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }, 1000);
};

export const shareAssessment = () => {
  if (navigator.share) {
    navigator.share({
      title: 'My Investment Assessment Results',
      text: 'Check out my personalized investment profile for closing the racial wealth gap',
      url: window.location.href
    })
    .then(() => toast.success("Successfully shared your assessment"))
    .catch((error) => toast.error("Error sharing assessment"));
  } else {
    // Fallback for browsers that don't support navigator.share
    navigator.clipboard.writeText(window.location.href)
      .then(() => toast.success("Link copied to clipboard"))
      .catch(() => toast.error("Failed to copy link"));
  }
};
