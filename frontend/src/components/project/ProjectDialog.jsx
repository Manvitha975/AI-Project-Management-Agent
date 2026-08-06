import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "../ui/dialog";

import { Button } from "../ui/button";

import { useCreateProject } from "../../hooks/useProjectMutations";

export default function ProjectDialog() {

  const [open, setOpen] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  const createProject = useCreateProject();

  function onSubmit(data) {

  createProject.mutate(
    data,
    {
      onSuccess: () => {
        reset();
        setOpen(false);
      },
    }
  );
}

  return (

    <Dialog open={open} onOpenChange={setOpen}>

      <DialogTrigger asChild>

        <Button>
          + New Project
        </Button>

      </DialogTrigger>

      <DialogContent className="max-w-lg">

        <DialogHeader>

          <DialogTitle>

            Create New Project

          </DialogTitle>

        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >

          <input
            {...register("name", {
              required: true,
            })}
            placeholder="Project Name"
            className="w-full border rounded-lg p-3"
          />

          <textarea
            {...register("description")}
            placeholder="Description"
            className="w-full border rounded-lg p-3"
          />
          <select
            {...register("status")}
            className="w-full border rounded-lg p-3"
          >
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          <select
            {...register("priority")}
            className="w-full border rounded-lg p-3"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <DialogFooter>

            <Button
              type="submit"
              disabled={createProject.isPending}
            >
              {createProject.isPending
                ? "Creating..."
                : "Create Project"}
            </Button>

          </DialogFooter>

        </form>

      </DialogContent>

    </Dialog>

  );

}