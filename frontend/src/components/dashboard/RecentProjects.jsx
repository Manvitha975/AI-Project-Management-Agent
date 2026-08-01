export default function RecentProjects({
  projects,
}) {

  return (

    <div className="bg-white rounded-2xl shadow p-6">

      <h2 className="font-semibold mb-5">

        Recent Projects

      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left py-3">

              Name

            </th>

            <th>Status</th>

            <th>Priority</th>

          </tr>

        </thead>

        <tbody>

          {projects.map((project) => (

            <tr
              key={project.id}
              className="border-b"
            >

              <td className="py-4">

                {project.name}

              </td>

              <td>

                {project.status}

              </td>

              <td>

                {project.priority}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}