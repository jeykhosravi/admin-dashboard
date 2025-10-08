import { getUsers } from '@/lib/data'
import { User } from '@/types';
import React from 'react'



export default async function page() {

    const users: User[] = await getUsers();
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Users</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow-sm">
        <table className="min-w-full text-sm text-gray-700">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Username</th>
              <th className="py-3 px-4">City</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="py-3 px-4">
                  {user.name.firstname} {user.name.lastname}
                </td>
                <td className="py-3 px-4">{user.email}</td>
                <td className="py-3 px-4">{user.username}</td>
                <td className="py-3 px-4">{user.address.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
