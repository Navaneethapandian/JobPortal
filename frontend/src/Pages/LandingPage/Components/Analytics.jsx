import { Briefcase, Target, TrendingUp, Users } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const Analytics = () => {
  const stats = [
    {
      icon: Users,
      title: "Active Users",
      value: "2.4M+",
      growth: "+15%",
      color: "blue",
    },
    {
      icon: Briefcase,
      title: "Open Jobs",
      value: "150K+",
      growth: "+10%",
      color: "purple",
    },
    {
      icon: Target,
      title: "Successful Hires",
      value: "85K+",
      growth: "+20%",
      color: "green",
    },
    {
      icon: TrendingUp,
      title: "Growth Rate",
      value: "32%",
      growth: "+8%",
      color: "orange",
    },
  ];

  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    green: "bg-green-100 text-green-600",
    orange: "bg-orange-100 text-orange-600",
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-gray-900">
            Platform{" "}
            <span className="text-blue-600">Analytics</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Real-Time insights and data-driven results that showcase the power of our platform in connecting talent with opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1,duration:0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div
                className={`w-14 h-14 flex items-center justify-center rounded-xl ${colorClasses[stat.color]}`}
              >
                <stat.icon className="w-7 h-7" />
              </div>

              <h3 className="mt-4 text-lg font-semibold text-gray-700">
                {stat.title}
              </h3>

              <p className="mt-2 text-3xl font-bold text-gray-900">
                {stat.value}
              </p>

              <p className="mt-1 text-sm text-green-600 font-medium">
                {stat.growth} from last month
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Analytics;
