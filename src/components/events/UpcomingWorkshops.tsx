
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { workshopData } from "./EventsData";
import { Link } from "react-router-dom";

interface UpcomingWorkshopsProps {
  category: string;
}

const UpcomingWorkshops = ({ category }: UpcomingWorkshopsProps) => {
  // Filter workshops by category
  const filteredWorkshops = workshopData.filter(
    (workshop) => workshop.category === category
  );
  
  return (
    <div className="border rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Workshop</TableHead>
            <TableHead className="hidden md:table-cell">Instructor</TableHead>
            <TableHead className="hidden md:table-cell">Date</TableHead>
            <TableHead className="hidden md:table-cell">Format</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredWorkshops.map((workshop) => (
            <TableRow key={workshop.id}>
              <TableCell>
                <div>
                  <div className="font-medium">{workshop.title}</div>
                  <div className="text-sm text-gray-500 md:hidden">
                    {workshop.date} • {workshop.format}
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">{workshop.instructor}</TableCell>
              <TableCell className="hidden md:table-cell">{workshop.date}</TableCell>
              <TableCell className="hidden md:table-cell">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  workshop.format === "Virtual" 
                    ? "bg-blue-100 text-blue-700" 
                    : "bg-green-100 text-green-700"
                }`}>
                  {workshop.format}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <Button size="sm" variant="outline" className="text-green-700 border-green-700" asChild>
                  <Link to={`/event-registration/${workshop.id}`}>
                    Enroll
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default UpcomingWorkshops;
