import { useState } from 'react';
import AuthGuard from 'src/components/Guard/AuthGuard';
import { DEPARTMENTS, ROLE_LEVELS } from 'src/utils/constants';
import { Pencil, Copy, Trash2 } from 'lucide-react';
import InlineSaveButton from 'src/components/utils/InlineSaveButton';

// Dummy vendor data
const initialVendors = [
  { id: 1, name: 'Acme Corp', address: 'acme@example.com',  },
];


const ManageVendor = () => {
    const [vendors, setVendors] = useState(initialVendors);
    const [vendorForm, setVendorForm] = useState({ id: '', name: '', address: '', gstNumber: '', fssaiNumber: '', pan: '', creditPeriod: '' });
    const [shouldDisplayAddVendor, setShouldDisplayAddVendor] = useState(false);

    const handleSaveVendor = () => {
        const newVendor = {
        id: vendors.length + 1,
        ...vendorForm,
        };
        setVendors((prev) => [...prev, newVendor]);
        setVendorForm({ id: '', name: '', address: '', gstNumber: '', fssaiNumber: '', pan: '', creditPeriod: '' });
        setShouldDisplayAddVendor(false);
    };

    const handleEdit = (vendor) => {
        setVendorForm({ id: vendor.id, name: vendor.name, address: vendor.address, gstNumber: vendor.gstNumber, fssaiNumber: vendor.fssaiNumber, pan: vendor.pan, creditPeriod: vendor.creditPeriod });
    };

    const handleCopy = (vendor) => {
        setVendorForm({ name: `${vendor.name} Copy`, address: vendor.address, gstNumber: vendor.gstNumber, fssaiNumber: vendor.fssaiNumber, pan: vendor.pan, creditPeriod: vendor.creditPeriod });
    };

    const handleDelete = (vendor) => {

        setVendors((prev) => prev.filter((v) => v.id !== vendor.id));
    };

    return (
        <AuthGuard requiredDepartment={DEPARTMENTS.procurement} minRoleLevel={ROLE_LEVELS.admin}>
              
            {/* Vendor Form */}
            <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-white dark:bg-dark-surface shadow-md rounded-xl p-4" hidden={!shouldDisplayAddVendor}
            >
                <div className='flex justify-between items-center mb-3'>
                    <h3 className="text-lg font-medium mb-3">Add / Update Vendor</h3>
                    <button className='text-lg border px-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700' onClick={() => setShouldDisplayAddVendor(false)}>X</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                    type="integer"
                    placeholder="Vendor Id"
                    value={vendorForm.id}
                    onChange={(e) => setVendorForm({ ...vendorForm, id: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-background dark:bg-dark-background"
                    hidden/>
                    <input
                    type="text"
                    placeholder="Vendor Name"
                    value={vendorForm.name}
                    onChange={(e) => setVendorForm({ ...vendorForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-background dark:bg-dark-background"
                    />
                    <input
                    type="text"
                    placeholder="Address"
                    value={vendorForm.address}
                    onChange={(e) => setVendorForm({ ...vendorForm, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-background dark:bg-dark-background"
                    />
                    <input
                    type="text"
                    placeholder="GST Number"
                    value={vendorForm.gstNumber}
                    onChange={(e) => setVendorForm({ ...vendorForm, gstNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-background dark:bg-dark-background"
                    />
                    <input
                    type="text"
                    placeholder="FSSAI Number"
                    value={vendorForm.fssaiNumber}
                    onChange={(e) => setVendorForm({ ...vendorForm, fssaiNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-background dark:bg-dark-background"
                    />
                    <input
                    type="text"
                    placeholder="PAN"
                    value={vendorForm.pan}
                    onChange={(e) => setVendorForm({ ...vendorForm, pan: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-background dark:bg-dark-background"
                    />
                    <input
                    type="integer"
                    placeholder="Credit Period"
                    value={vendorForm.creditPeriod}
                    onChange={(e) => setVendorForm({ ...vendorForm, creditPeriod: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-background dark:bg-dark-background"
                    />
                    <InlineSaveButton onConfirm={handleSaveVendor} />
                </div>
            </form>

            {/* Existing Vendors */}
            <div className="bg-white dark:bg-dark-surface shadow-md rounded-xl p-4">
            <div className='flex justify-between items-center mb-3 text-black dark:text-white'>
                <h3 className="text-lg font-medium mb-3">Existing Vendor</h3>
                <button className='text-lg border border-black px-2 rounded hover:bg-blue-400 dark:hover:bg-gray-500' onClick={() => setShouldDisplayAddVendor(true)}>+ New Vendor</button>
            </div>
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {vendors.map((vendor) => (
                <li
                    key={vendor.id}
                    className="flex justify-between items-center py-3 px-2 group focus-within:ring-2 focus-within:ring-primary"
                    tabIndex={0}
                >
                    <div className="flex-1 truncate">
                    <p className="font-semibold">{vendor.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                        {vendor.contactInfo}
                    </p>
                    </div>
                    <div className="flex gap-3 ml-4">
                    <button
                        onClick={() => handleEdit(vendor)}
                        className="p-2 rounded hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary"
                        aria-label={`Edit vendor ${vendor.name}`}
                    >
                        <Pencil size={18} />
                    </button>
                    <button
                        onClick={() => handleCopy(vendor)}
                        className="p-2 rounded hover:bg-surface-light focus:outline-none focus:ring-2 focus:ring-accent"
                        aria-label={`Copy vendor ${vendor.name}`}
                    >
                        <Copy size={18} />
                    </button>
                    <button
                        onClick={() => handleDelete(vendor)}
                        className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-500"
                        aria-label={`Delete vendor ${vendor.name}`}
                    >
                        <Trash2 size={18} className="text-red-600 dark:text-red-400" />
                    </button>
                    </div>
                </li>
                ))}
            </ul>
            </div>
        </AuthGuard>
    )
};

export default ManageVendor;