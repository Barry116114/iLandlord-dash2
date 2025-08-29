"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [filterType, setFilterType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editContact, setEditContact] = useState(null);
  const [toast, setToast] = useState(null);
  const [deleteContact, setDeleteContact] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    company: "",
    phone: "",
    email: "",
    favorite: false,
  });

  // Pagination state
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("contacts") || "[]");
    setContacts(stored);
  }, []);

  const favoriteContacts = contacts.filter((c) => c.favorite);

  const filteredContacts = contacts.filter((c) => {
    const matchesType = filterType === "All" || c.type === filterType;
    const matchesSearch = c.name?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  // Pagination slice
  const totalPages = Math.ceil(filteredContacts.length / itemsPerPage);
  const paginatedContacts = filteredContacts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  function handleAddContact() {
    setIsEditMode(false);
    setFormData({
      name: "",
      type: "",
      company: "",
      phone: "",
      email: "",
      favorite: false,
    });
    setIsModalOpen(true);
  }

  function handleEdit(contact) {
    setIsEditMode(true);
    setEditContact(contact);
    setFormData(contact);
    setIsModalOpen(true);
  }

  function handleSaveContact() {
    if (isEditMode) {
      const updated = contacts.map((c) =>
        c.id === editContact.id ? { ...formData, id: editContact.id } : c
      );
      setContacts(updated);
      localStorage.setItem("contacts", JSON.stringify(updated));
      setToast({ message: "Contact updated successfully!" });
    } else {
      const newContact = {
        ...formData,
        id: Date.now(),
      };
      const updated = [...contacts, newContact];
      setContacts(updated);
      localStorage.setItem("contacts", JSON.stringify(updated));
      setToast({ message: "Contact added successfully!" });
    }
    setIsModalOpen(false);
  }

  function confirmDelete() {
    const updated = contacts.filter((c) => c.id !== deleteContact.id);
    setContacts(updated);
    localStorage.setItem("contacts", JSON.stringify(updated));
    setToast({ message: `${deleteContact.name} deleted successfully!` });
    setDeleteContact(null);
  }

  function toggleFavorite(contact) {
    const updated = contacts.map((c) =>
      c.id === contact.id ? { ...c, favorite: !c.favorite } : c
    );
    setContacts(updated);
    localStorage.setItem("contacts", JSON.stringify(updated));
    setToast({
      message: `${contact.name} ${contact.favorite ? "removed from" : "marked as"} favorite.`,
    });
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Contacts</h1>

        {/* Top actions */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full border border-gray-300 rounded p-2"
            />
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded p-2"
            >
              <option value="All">All Types</option>
              <option value="Owner">Owner</option>
              <option value="Agent">Agent</option>
              <option value="Tenant">Tenant</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <button
              onClick={handleAddContact}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Add Contact
            </button>
            <button
              onClick={() => setToast({ message: "Upload CSV coming soon!" })}
              className="bg-gray-700 text-white px-4 py-2 rounded"
            >
              Upload CSV
            </button>
          </div>
        </div>

        {/* Favorite contacts */}
        <h2 className="text-lg font-semibold mb-3">Favorite Contacts</h2>
        {favoriteContacts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {favoriteContacts.map((contact) => (
              <div
                key={contact.id}
                className="border rounded p-4 shadow hover:shadow-lg transition relative"
              >
                <button
                  onClick={() => toggleFavorite(contact)}
                  className="absolute top-2 right-2 text-yellow-500 hover:text-yellow-700"
                  title="Remove from favorites"
                >
                  ★
                </button>
                <p className="font-bold">{contact.name}</p>
                <span
                  className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                    contact.type === "Owner"
                      ? "bg-blue-100 text-blue-800"
                      : contact.type === "Agent"
                      ? "bg-purple-100 text-purple-800"
                      : contact.type === "Tenant"
                      ? "bg-green-100 text-green-800"
                      : "bg-orange-100 text-orange-800"
                  }`}
                >
                  {contact.type}
                </span>
                <p className="text-gray-700">{contact.phone}</p>
                <p className="text-gray-700">{contact.email}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 mb-8">No favorite contacts yet.</p>
        )}

        {/* All contacts table */}
        <h2 className="text-lg font-semibold mb-3">All Contacts</h2>
        {paginatedContacts.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full border text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border p-2 text-left">Name</th>
                    <th className="border p-2 text-left">Type</th>
                    <th className="border p-2 text-left">Company</th>
                    <th className="border p-2 text-left">Phone</th>
                    <th className="border p-2 text-left">Email</th>
                    <th className="border p-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedContacts.map((contact) => (
                    <tr key={contact.id}>
                      <td className="border p-2">
                        <a href={`/contacts/${contact.id}`} className="text-blue-600 hover:underline">
                          {contact.name}
                        </a>
                      </td>
                      <td className="border p-2">{contact.type}</td>
                      <td className="border p-2">{contact.company}</td>
                      <td className="border p-2">{contact.phone}</td>
                      <td className="border p-2">{contact.email}</td>
                      <td className="border p-2 space-x-2">
                        <button className="text-blue-600 hover:underline" onClick={() => handleEdit(contact)}>
                          Edit
                        </button>
                        <button className="text-red-600 hover:underline" onClick={() => setDeleteContact(contact)}>
                          Delete
                        </button>
                        <button className="text-yellow-600 hover:underline" onClick={() => toggleFavorite(contact)}>
                          ★
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination controls */}
            <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
              <span>
                Showing {(currentPage - 1) * itemsPerPage + 1}–
                {Math.min(currentPage * itemsPerPage, filteredContacts.length)} of {filteredContacts.length}
              </span>
              <div className="space-x-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        ) : (
          <p className="text-gray-500">No contacts found.</p>
        )}
      </div>

      {/* Modal Components */}
      {isModalOpen && (
        <Modal title={isEditMode ? "Edit Contact" : "Add Contact"} onClose={() => setIsModalOpen(false)}>
  <div className="space-y-4">
    <input
      type="text"
      placeholder="Name"
      value={formData.name}
      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      className="w-full border border-gray-300 rounded p-2"
    />
    <select
      value={formData.type}
      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
      className="w-full border border-gray-300 rounded p-2"
    >
      <option value="">Select Type</option>
      <option value="Owner">Owner</option>
      <option value="Agent">Agent</option>
      <option value="Tenant">Tenant</option>
      <option value="Maintenance">Maintenance</option>
    </select>
    <input
      type="text"
      placeholder="Company"
      value={formData.company}
      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
      className="w-full border border-gray-300 rounded p-2"
    />
    <input
      type="text"
      placeholder="Phone"
      value={formData.phone}
      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      className="w-full border border-gray-300 rounded p-2"
    />
    <input
      type="email"
      placeholder="Email"
      value={formData.email}
      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      className="w-full border border-gray-300 rounded p-2"
    />
    <label className="flex items-center space-x-2">
      <input
        type="checkbox"
        checked={formData.favorite}
        onChange={(e) =>
          setFormData({ ...formData, favorite: e.target.checked })
        }
      />
      <span>Mark as favorite</span>
    </label>
  </div>

  <div className="mt-6 flex justify-end gap-2">
    <button
      onClick={() => setIsModalOpen(false)}
      className="bg-gray-400 text-white px-4 py-2 rounded"
    >
      Cancel
    </button>
    <button
      onClick={handleSaveContact}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Save Contact
    </button>
  </div>
</Modal>

      )}

      {deleteContact && (
        <Modal title="Delete Contact" onClose={() => setDeleteContact(null)}>
          <p className="text-center mb-4">Are you sure you want to delete <strong>{deleteContact.name}</strong>?</p>
          <div className="flex justify-end gap-2">
            <button className="bg-gray-300 px-4 py-2 rounded" onClick={() => setDeleteContact(null)}>Cancel</button>
            <button className="bg-red-600 text-white px-4 py-2 rounded" onClick={confirmDelete}>Delete</button>
          </div>
        </Modal>
      )}

      {toast && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded shadow flex items-center">
          <span>{toast.message}</span>
          <button onClick={() => setToast(null)} className="ml-3 text-white font-bold">×</button>
        </div>
      )}
    </DashboardLayout>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded p-6 w-full max-w-md shadow-lg">
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        {children}
        <div className="mt-4 text-center">
          <button onClick={onClose} className="text-sm text-gray-500 hover:underline">Close</button>
        </div>
      </div>
    </div>
  );
}
