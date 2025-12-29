import { useState } from 'react';
import { motion } from 'framer-motion';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, horizontalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

const columns = {
  id: { label: 'ID', key: 'id' as keyof User },
  name: { label: 'Name', key: 'name' as keyof User },
  email: { label: 'Email', key: 'email' as keyof User },
  role: { label: 'Role', key: 'role' as keyof User },
  status: { label: 'Status', key: 'status' as keyof User },
};

const SortableHeader = ({ id, children, onClick }: { id: string; children: React.ReactNode; onClick: () => void }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <th
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer select-none"
      onClick={onClick}
    >
      {children}
    </th>
  );
};

const Users = () => {
  const mockUsers: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  ];

  const [columnOrder, setColumnOrder] = useState<(keyof typeof columns)[]>(['id', 'name', 'email', 'role', 'status']);
  const [sortBy, setSortBy] = useState<keyof User | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const activeKey = active.id as keyof typeof columns;
      const overKey = over.id as keyof typeof columns;
      const oldIndex = columnOrder.indexOf(activeKey);
      const newIndex = columnOrder.indexOf(overKey);
      const newOrder = [...columnOrder];
      newOrder.splice(oldIndex, 1);
      newOrder.splice(newIndex, 0, activeKey);
      setColumnOrder(newOrder);
    }
  };

  const handleSort = (key: keyof User) => {
    if (sortBy === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(key);
      setSortDirection('asc');
    }
  };

  let sortedUsers = [...mockUsers];
  if (sortBy) {
    sortedUsers.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-800">Users</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
        >
          Add User
        </motion.button>
      </div>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
                <tr>
                  {columnOrder.map((colKey) => (
                    <SortableHeader key={colKey} id={colKey} onClick={() => handleSort(columns[colKey].key)}>
                      {columns[colKey].label} {sortBy === columns[colKey].key ? (sortDirection === 'asc' ? '↑' : '↓') : ''}
                    </SortableHeader>
                  ))}
                </tr>
              </SortableContext>
            </DndContext>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedUsers.map((user, index) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                className="hover:bg-gray-50"
              >
                {columnOrder.map((colKey) => {
                  const key = columns[colKey].key;
                  const value = user[key];
                  if (key === 'status') {
                    return (
                      <td key={colKey} className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          value === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {value}
                        </span>
                      </td>
                    );
                  }
                  return <td key={colKey} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{value}</td>;
                })}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default Users;