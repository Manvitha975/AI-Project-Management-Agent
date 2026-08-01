import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "../ui/table";

import { Button } from "../ui/button";
import { Pencil, Trash2 } from "lucide-react";
import StatusBadge from "./StatusBadge";

export default function ProjectTable({
  projects,
  onEdit,
  onDelete,
}) {
  if (!projects || projects.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-10 text-center text-gray-500">
        No projects found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">

      <Table>

        <TableHeader>

          <TableRow>

            <TableHead>Project Name</TableHead>

            <TableHead>Status</TableHead>

            <TableHead>Priority</TableHead>

            <TableHead>Created</TableHead>

            <TableHead className="text-right">
              Actions
            </TableHead>

          </TableRow>

        </TableHeader>

        <TableBody>

          {projects.map((project) => (

            <TableRow key={project.id}>

              <TableCell className="font-medium">
                {project.name}
              </TableCell>

              <TableCell>
                <StatusBadge status={project.status} />
              </TableCell>

              <TableCell>
                {project.priority}
              </TableCell>

              <TableCell>
                {new Date(project.created_at).toLocaleDateString()}
              </TableCell>

              <TableCell>

                <div className="flex justify-end gap-2">

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit?.(project)}
                  >
                    <Pencil className="w-4 h-4 mr-1" />
                    Edit
                  </Button>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete?.(project)}
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </Button>

                </div>

              </TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>

    </div>
  );
}