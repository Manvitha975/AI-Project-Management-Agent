import { Badge } from "../ui/badge";

export default function StatusBadge({ status }) {

  let color = "";

  switch (status) {

    case "Planning":
      color = "bg-yellow-100 text-yellow-700";
      break;

    case "In Progress":
      color = "bg-blue-100 text-blue-700";
      break;

    case "Completed":
      color = "bg-green-100 text-green-700";
      break;

    default:
      color = "";
  }

  return (
    <Badge className={color}>
      {status}
    </Badge>
  );
}