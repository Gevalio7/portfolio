import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, horizontalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { userAPI } from '../../services/api';

interface User {
  id: number;
  name: string;
  role: string;
  status: string;
  phone: string;
  telegramId: string;
  tickets: number;
  lastLogin: string;
}

const columns = {
  name: { label: 'Имя', key: 'name' as keyof User },
  role: { label: 'Роль', key: 'role' as keyof User },
  status: { label: 'Статус', key: 'status' as keyof User },
  phone: { label: 'Телефон', key: 'phone' as keyof User },
  telegramId: { label: 'Telegram ID', key: 'telegramId' as keyof User },
  tickets: { label: 'Тикеты', key: 'tickets' as keyof User },
  lastLogin: { label: 'Последний вход', key: 'lastLogin' as keyof User },
  actions: { label: 'Действия', key: 'id' as keyof User }, // Using id for actions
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
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [columnOrder, setColumnOrder] = useState<(keyof typeof columns)[]>(['name', 'role', 'status', 'phone', 'telegramId', 'tickets', 'lastLogin', 'actions']);
  const [sortBy, setSortBy] = useState<keyof User | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await userAPI.getUsers();
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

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

  let sortedUsers = [...users];
  if (sortBy) {
    sortedUsers.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  if (loading) {
    return <div>Loading...</div>;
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
                  if (colKey === 'status') {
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
                  if (colKey === 'actions') {
                    return (
                      <td key={colKey} className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                        <button className="text-red-600 hover:text-red-900">Delete</button>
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