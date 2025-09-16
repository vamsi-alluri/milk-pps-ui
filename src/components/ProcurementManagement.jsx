import { useState } from 'react';
import AuthGuard from 'src/components/Guard/AuthGuard';
import { DEPARTMENTS, ROLE_LEVELS } from 'src/utils/constants';
import { Pencil, Copy, Trash2 } from 'lucide-react';
import InlineSaveButton from './utils/InlineSaveButton';
import ManageVendor from 'src/components/procurement/ManageVendor'

// Dummy vendor data
const initialVendors = [
  { id: 1, name: 'Acme Corp', contactInfo: 'acme@example.com' },
];

const tabs = ['Vendors', 'Routes', 'Sub-Products', 'Products'];

const ProcurementManagement = () => {
  const [activeTab, setActiveTab] = useState('Vendors');

  // Figure out a way to save the state, it should stay if you move around the below tabs. Going from vendors to routes for reference should work.
  // If, I don't want it to work, ask for a confirmation before leaving.

  return (
    <AuthGuard requiredDepartment={DEPARTMENTS.procurement} minRoleLevel={ROLE_LEVELS.admin}>
      <div className="flex min-h-screen bg-background text-text-primary dark:bg-dark-background dark:text-dark-text">
        {/* Sidebar */}
        <div className="w-48 bg-surface dark:bg-dark-surface p-4 border-r border-gray-300 dark:border-gray-700">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-3 py-2 mb-2 rounded-lg transition
                ${activeTab === tab
                  ? 'bg-primary text-white dark:bg-dark-primary'
                  : 'hover:bg-primary-light dark:hover:bg-dark-accent'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          {/* <h2 className="text-2xl font-semibold mb-6">{activeTab}</h2> The heading takes up a lot of space.*/}

          {activeTab === 'Vendors' && (
            <div className="space-y-6">
              {/* Vendor Form */}
              <ManageVendor />
            </div>
          )}
          {activeTab === 'Routes' && (
            <div className="space-y-6">
              {/* Vendor Form */}
              <ManageVendor />
            </div>
          )}
          {activeTab === 'Sub-Products' && (
            <div className="space-y-6">
              {/* Vendor Form */}
              <ManageVendor />
            </div>
          )}
          {activeTab === 'Products' && (
            <div className="space-y-6">
              {/* Vendor Form */}
              <ManageVendor />
            </div>
          )}
        </div>
      </div>
    </AuthGuard>
  );
};

export default ProcurementManagement;
