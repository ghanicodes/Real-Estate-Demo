import { LayoutDashboard, Building, UserCircle, Settings, PlusCircle, LogOut } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sticky top-24">
              <div className="flex items-center gap-4 mb-8 p-2">
                <div className="h-12 w-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-xl">
                  JD
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">John Doe</h3>
                  <p className="text-sm text-slate-500">Agent</p>
                </div>
              </div>

              <nav className="space-y-1">
                <a href="#" className="flex items-center gap-3 px-4 py-3 bg-brand-50 text-brand-700 rounded-xl font-medium">
                  <LayoutDashboard className="h-5 w-5" />
                  Dashboard
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
                  <Building className="h-5 w-5" />
                  My Listings
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
                  <PlusCircle className="h-5 w-5" />
                  Add Property
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
                  <UserCircle className="h-5 w-5" />
                  Profile
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
                  <Settings className="h-5 w-5" />
                  Settings
                </a>
              </nav>

              <div className="mt-8 pt-4 border-t border-slate-100">
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl font-medium transition-colors">
                  <LogOut className="h-5 w-5" />
                  Sign out
                </a>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Overview</h1>
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <div className="text-slate-500 text-sm font-medium mb-1">Total Active Listings</div>
                <div className="text-3xl font-bold text-slate-900">12</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <div className="text-slate-500 text-sm font-medium mb-1">Total Views (30 days)</div>
                <div className="text-3xl font-bold text-slate-900">4,209</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <div className="text-slate-500 text-sm font-medium mb-1">Messages</div>
                <div className="text-3xl font-bold text-slate-900">8</div>
              </div>
            </div>

            {/* Recent Activity placeholder */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Additions</h2>
              <div className="flex items-center justify-center h-48 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
                <div className="text-center">
                   <p className="text-slate-500 mb-4">You haven't added any properties recently.</p>
                   <button className="bg-brand-600 hover:bg-brand-700 text-white font-medium px-4 py-2 rounded-lg transition-colors">
                     Add New Property
                   </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
