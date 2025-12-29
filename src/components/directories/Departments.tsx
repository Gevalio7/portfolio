import { motion } from 'framer-motion';

const Departments = () => {
  const mockDepartments = [
    { id: 1, name: 'IT Support', manager: 'Alice Brown', employees: 15 },
    { id: 2, name: 'HR', manager: 'Charlie Wilson', employees: 8 },
    { id: 3, name: 'Finance', manager: 'Diana Lee', employees: 12 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-800">Departments</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
        >
          Add Department
        </motion.button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockDepartments.map((dept, index) => (
          <motion.div
            key={dept.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{dept.name}</h3>
            <p className="text-gray-600 mb-1">Manager: {dept.manager}</p>
            <p className="text-gray-600">Employees: {dept.employees}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Departments;