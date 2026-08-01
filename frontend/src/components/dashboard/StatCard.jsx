import { motion } from "framer-motion";
import { Card } from "../ui/card";

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "text-blue-600",
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="p-6 shadow-sm hover:shadow-lg transition-all rounded-2xl">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm text-slate-500">

              {title}

            </p>

            <h2 className="text-4xl font-bold mt-3">

              {value}

            </h2>

          </div>

          <div className={`${color}`}>

            <Icon size={34} />

          </div>

        </div>

      </Card>
    </motion.div>
  );
}