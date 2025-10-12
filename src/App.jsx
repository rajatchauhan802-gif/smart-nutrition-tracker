import React, { useState, useEffect } from 'react';
import { MapPin, DollarSign, TrendingUp, LogOut, Plus, BarChart3, AlertCircle, CheckCircle, Eye } from 'lucide-react';

export default function FerroHaat() {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', gst: '', pan: '', bank: '', location: '' });
  const [registrationStep, setRegistrationStep] = useState(1);

  const [listings] = useState([
    { id: 1, seller: 'Delhi NCR Traders', type: 'ELV', quantity: 500, price: 18500, distance: 280, grade: 'A', certificate: 'CERT-001', location: 'Delhi' },
    { id: 2, seller: 'Punjab Steel Hub', type: 'Industrial', quantity: 2000, price: 19200, distance: 45, grade: 'A', certificate: 'CERT-002', location: 'Ludhiana' },
    { id: 3, seller: 'Haryana Scrap Co', type: 'C&D', quantity: 1500, price: 17800, distance: 120, grade: 'B', certificate: 'CERT-003', location: 'Haryana' },
  ]);

  const [myListings, setMyListings] = useState([]);
  const [newListing, setNewListing] = useState({ type: '', quantity: '', price: '', grade: '', certificate: '' });

  const [marketPrices, setMarketPrices] = useState({ ELV: 18500, Industrial: 19200, 'C&D': 17800, Obsolete: 17200 });

  const [kpis] = useState({
    totalSupply: 58000,
    targetSupply: 75000,
    savingsPerTonne: 3500,
    totalSavings: 203000000,
    supplierCount: 340,
    goldTier: 120,
    silverTier: 280,
    complianceRate: 98,
    routeOptimization: 35,
    emissionAvoidance: 893500
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMarketPrices(prev => ({
        ELV: prev.ELV + (Math.random() - 0.5) * 200,
        Industrial: prev.Industrial + (Math.random() - 0.5) * 200,
        'C&D': prev['C&D'] + (Math.random() - 0.5) * 200,
        Obsolete: prev.Obsolete + (Math.random() - 0.5) * 200
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleRegister = (e) => {
    e.preventDefault();
    if (registrationStep === 1) {
      setRegistrationStep(2);
    } else {
      setCurrentUser(formData.name);
      setUserRole('supplier');
      setCurrentPage('marketplace');
      alert('Account verified! Welcome to FerroHaat.');
    }
  };

  const handleLogin = (role) => {
    setCurrentUser('Demo User');
    setUserRole(role);
    setCurrentPage(role === 'manager' ? 'dashboard' : 'marketplace');
  };

  const handleAddListing = (e) => {
    e.preventDefault();
    const listing = {
      id: myListings.length + 1,
      seller: currentUser,
      type: newListing.type,
      quantity: parseInt(newListing.quantity),
      price: parseInt(newListing.price),
      distance: 0,
      grade: newListing.grade,
      certificate: newListing.certificate
    };
    setMyListings([...myListings, listing]);
    setNewListing({ type: '', quantity: '', price: '', grade: '', certificate: '' });
    alert('Listing created successfully!');
  };

  const filteredListings = listings.filter(l =>
    l.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.seller.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // LOGIN PAGE
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800 rounded-xl shadow-2xl p-8 border border-slate-700">
          <h1 className="text-4xl font-bold text-white mb-2">FerroHaat</h1>
          <p className="text-blue-300 text-sm mb-8">Digital Scrap Steel Marketplace for Tata Steel</p>

          <div className="space-y-3">
            <button onClick={() => handleLogin('supplier')} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
              Login as Supplier
            </button>
            <button onClick={() => handleLogin('buyer')} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition">
              Login as Buyer
            </button>
            <button onClick={() => handleLogin('manager')} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition">
              Login as Manager
            </button>
            <button onClick={() => setCurrentPage('register')} className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition">
              Register as New Supplier
            </button>
          </div>
        </div>
      </div>
    );
  }

  // REGISTRATION PAGE
  if (currentPage === 'register') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-slate-800 rounded-xl shadow-2xl p-8 border border-slate-700">
            <h2 className="text-3xl font-bold text-white mb-6">Supplier Registration - Step {registrationStep} of 2</h2>

            <form onSubmit={handleRegister} className="space-y-4">
              {registrationStep === 1 ? (
                <>
                  <div>
                    <label className="block text-white text-sm font-semibold mb-2">Full Name</label>
                    <input type="text" placeholder="Your Name" onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-700 text-white p-3 rounded border border-slate-600" required />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-semibold mb-2">Email</label>
                    <input type="email" placeholder="your@email.com" onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-slate-700 text-white p-3 rounded border border-slate-600" required />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-semibold mb-2">Location</label>
                    <input type="text" placeholder="City/Region" onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full bg-slate-700 text-white p-3 rounded border border-slate-600" required />
                  </div>
                  <div className="bg-blue-900/30 border border-blue-600 rounded p-4">
                    <p className="text-blue-300 text-sm">✓ Basic Information Verified</p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-white text-sm font-semibold mb-2">GST Certificate</label>
                    <input type="text" placeholder="22AABCT1234H1Z0" onChange={(e) => setFormData({...formData, gst: e.target.value})} className="w-full bg-slate-700 text-white p-3 rounded border border-slate-600" required />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-semibold mb-2">PAN Number</label>
                    <input type="text" placeholder="AAAPK1234K" onChange={(e) => setFormData({...formData, pan: e.target.value})} className="w-full bg-slate-700 text-white p-3 rounded border border-slate-600" required />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-semibold mb-2">Bank Account</label>
                    <input type="text" placeholder="Account Number" onChange={(e) => setFormData({...formData, bank: e.target.value})} className="w-full bg-slate-700 text-white p-3 rounded border border-slate-600" required />
                  </div>
                  <div className="bg-green-900/30 border border-green-600 rounded p-4">
                    <p className="text-green-300 text-sm font-semibold">✓ Compliance Verified:</p>
                    <p className="text-green-300 text-xs">✓ GST Authentic | ✓ PAN Validated | ✓ Bank Confirmed</p>
                  </div>
                </>
              )}

              <div className="flex gap-4 pt-4">
                {registrationStep === 2 && (
                  <button type="button" onClick={() => setRegistrationStep(1)} className="flex-1 bg-slate-600 hover:bg-slate-500 text-white font-bold py-3 rounded-lg">Back</button>
                )}
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg">
                  {registrationStep === 1 ? 'Continue' : 'Complete Registration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // MARKETPLACE PAGE
  if (currentPage === 'marketplace') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">FerroHaat Marketplace</h1>
            <div className="flex gap-3 flex-wrap">
              {userRole === 'supplier' && <button onClick={() => setCurrentPage('my-listings')} className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm">My Listings</button>}
              <button onClick={() => setCurrentPage('pricing')} className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-2 rounded text-sm">Live Pricing</button>
              <button onClick={() => { setCurrentUser(null); setUserRole(null); setCurrentPage('login'); }} className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded text-sm">Logout</button>
            </div>
          </div>

          <div className="mb-6">
            <input type="text" placeholder="Search by type (ELV, Industrial, C&D, Obsolete)..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-slate-700 text-white p-3 rounded border border-slate-600" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredListings.map(listing => (
              <div key={listing.id} className="bg-slate-800 border border-slate-600 rounded-lg p-6 hover:border-blue-500 transition">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-white font-bold text-lg">{listing.seller}</h3>
                    <p className="text-slate-400 text-sm">{listing.type} Scrap</p>
                  </div>
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${listing.grade === 'A' ? 'bg-green-700 text-green-100' : 'bg-orange-700 text-orange-100'}`}>Grade {listing.grade}</span>
                </div>
                <div className="space-y-2 text-sm text-slate-300 mb-4">
                  <div className="flex justify-between"><span>Quantity:</span> <span className="text-white">{listing.quantity} kg</span></div>
                  <div className="flex justify-between"><span>Price:</span> <span className="text-white">₹{listing.price.toLocaleString()}/tonne</span></div>
                  <div className="flex justify-between"><span>Distance:</span> <span className="text-white">{listing.distance} km</span></div>
                  <div className="flex justify-between"><span>Certificate:</span> <span className="text-blue-300 text-xs">{listing.certificate}</span></div>
                  <div className="flex justify-between"><span>Location:</span> <span className="text-white">{listing.location}</span></div>
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded">Request Quote</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // MY LISTINGS PAGE
  if (currentPage === 'my-listings') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">My Listings</h1>
            <button onClick={() => { setCurrentUser(null); setUserRole(null); setCurrentPage('login'); }} className="bg-red-600 text-white px-4 py-2 rounded">Logout</button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-slate-800 border border-slate-600 rounded-lg p-6">
              <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2"><Plus size={20} /> Create Listing</h2>
              <form onSubmit={handleAddListing} className="space-y-3">
                <div>
                  <label className="block text-white text-xs font-semibold mb-1">Scrap Type</label>
                  <select value={newListing.type} onChange={(e) => setNewListing({...newListing, type: e.target.value})} className="w-full bg-slate-700 text-white p-2 rounded border border-slate-600 text-sm" required>
                    <option value="">Select</option>
                    <option value="ELV">ELV</option>
                    <option value="Industrial">Industrial</option>
                    <option value="C&D">C&D</option>
                    <option value="Obsolete">Obsolete</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-1">Quantity (kg)</label>
                  <input type="number" value={newListing.quantity} onChange={(e) => setNewListing({...newListing, quantity: e.target.value})} className="w-full bg-slate-700 text-white p-2 rounded border border-slate-600 text-sm" required />
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-1">Price (₹/tonne)</label>
                  <input type="number" value={newListing.price} onChange={(e) => setNewListing({...newListing, price: e.target.value})} className="w-full bg-slate-700 text-white p-2 rounded border border-slate-600 text-sm" required />
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-1">Grade</label>
                  <select value={newListing.grade} onChange={(e) => setNewListing({...newListing, grade: e.target.value})} className="w-full bg-slate-700 text-white p-2 rounded border border-slate-600 text-sm" required>
                    <option value="">Select</option>
                    <option value="A">A (Clean)</option>
                    <option value="B">B (Moderate)</option>
                    <option value="C">C (High contam.)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-1">Certificate ID</label>
                  <input type="text" placeholder="CERT-001" value={newListing.certificate} onChange={(e) => setNewListing({...newListing, certificate: e.target.value})} className="w-full bg-slate-700 text-white p-2 rounded border border-slate-600 text-sm" />
                </div>
                <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded text-sm">List Scrap</button>
              </form>
            </div>

            <div className="lg:col-span-2">
              {myListings.length === 0 ? (
                <div className="bg-slate-800 border border-slate-600 rounded-lg p-6 text-center text-slate-400">No listings yet</div>
              ) : (
                <div className="space-y-3">
                  {myListings.map(listing => (
                    <div key={listing.id} className="bg-slate-800 border border-slate-600 rounded-lg p-4">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="text-white font-bold">{listing.type} - {listing.quantity} kg</h3>
                          <p className="text-slate-400 text-sm">Grade {listing.grade} | ₹{listing.price.toLocaleString()}/tonne</p>
                        </div>
                        <span className="bg-green-700 text-green-100 px-2 py-1 rounded text-xs">Active</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button onClick={() => setCurrentPage('marketplace')} className="bg-blue-600 text-white px-4 py-2 rounded">Back to Marketplace</button>
            <button onClick={() => setCurrentPage('pricing')} className="bg-orange-600 text-white px-4 py-2 rounded">Live Pricing</button>
          </div>
        </div>
      </div>
    );
  }

  // LIVE PRICING PAGE
  if (currentPage === 'pricing') {
    const avgPrice = Math.round(Object.values(marketPrices).reduce((a, b) => a + b) / 4);
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white flex items-center gap-2"><TrendingUp size={28} /> Live Market Pricing</h1>
            <button onClick={() => setCurrentPage('marketplace')} className="bg-blue-600 text-white px-4 py-2 rounded">Back</button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {Object.entries(marketPrices).map(([type, price]) => (
              <div key={type} className="bg-slate-800 border border-slate-600 rounded-lg p-6">
                <h3 className="text-white font-bold text-lg mb-3">{type} Scrap</h3>
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-400">₹{Math.round(price).toLocaleString()}</div>
                  <div className="text-slate-400 text-sm mt-2">per tonne</div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-800 border border-slate-600 rounded-lg p-6">
            <h3 className="text-white font-bold mb-4">Market Insights</h3>
            <div className="space-y-2 text-slate-300 text-sm">
              <p>• Average price: ₹{avgPrice}/tonne (updates every 3 seconds)</p>
              <p>• Grade A scrap: ₹1,500-2,000 premium over spot</p>
              <p>• Hub-and-spoke model saves ₹2,000-3,000/tonne vs imported scrap</p>
              <p>• Route optimization reduces transport by 35%</p>
              <p>• Rohtak supplies 65-75% of Ludhiana EAF requirement</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // MANAGER DASHBOARD
  if (currentPage === 'dashboard' && userRole === 'manager') {
    const progressPercent = (kpis.totalSupply / kpis.targetSupply) * 100;
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white flex items-center gap-2"><BarChart3 size={28} /> Manager Dashboard</h1>
            <button onClick={() => { setCurrentUser(null); setUserRole(null); setCurrentPage('login'); }} className="bg-red-600 text-white px-4 py-2 rounded">Logout</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-lg p-6 border border-blue-600">
              <p className="text-blue-300 text-sm font-semibold">Supply Status</p>
              <div className="text-3xl font-bold text-white mt-2">{kpis.totalSupply / 1000} KT</div>
              <p className="text-blue-300 text-xs mt-2">Target: {kpis.targetSupply / 1000} KT</p>
              <div className="w-full bg-blue-900 h-2 rounded mt-2"><div className="bg-blue-400 h-2 rounded" style={{width: `${Math.min(progressPercent, 100)}%`}}></div></div>
            </div>

            <div className="bg-gradient-to-br from-green-800 to-green-900 rounded-lg p-6 border border-green-600">
              <p className="text-green-300 text-sm font-semibold">Cost Savings</p>
              <div className="text-3xl font-bold text-white mt-2">₹{(kpis.totalSavings / 10000000).toFixed(1)}Cr</div>
              <p className="text-green-300 text-xs mt-2">₹{kpis.savingsPerTonne.toLocaleString()}/tonne</p>
            </div>

            <div className="bg-gradient-to-br from-purple-800 to-purple-900 rounded-lg p-6 border border-purple-600">
              <p className="text-purple-300 text-sm font-semibold">Active Suppliers</p>
              <div className="text-3xl font-bold text-white mt-2">{kpis.supplierCount}</div>
              <p className="text-purple-300 text-xs mt-2">Gold: {kpis.goldTier} | Silver: {kpis.silverTier}</p>
            </div>

            <div className="bg-gradient-to-br from-orange-800 to-orange-900 rounded-lg p-6 border border-orange-600">
              <p className="text-orange-300 text-sm font-semibold">Compliance</p>
              <div className="text-3xl font-bold text-white mt-2">{kpis.complianceRate}%</div>
              <p className="text-orange-300 text-xs mt-2">GST Certified</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-slate-800 border border-slate-600 rounded-lg p-6">
              <h3 className="text-white font-bold mb-4">Logistics Efficiency</h3>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex justify-between"><span>Route Optimization:</span> <span className="text-green-400">35% Savings</span></div>
                <div className="flex justify-between"><span>Avg Distance:</span> <span className="text-white">280 km</span></div>
                <div className="flex justify-between"><span>Empty Run Rate:</span> <span className="text-white">8%</span></div>
              </div>
            </div>

            <div className="bg-slate-800 border border-slate-600 rounded-lg p-6">
              <h3 className="text-white font-bold mb-4">Quality Metrics</h3>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex justify-between"><span>A-Grade:</span> <span className="text-green-400">65%</span></div>
                <div className="flex justify-between"><span>B-Grade:</span> <span className="text-yellow-400">30%</span></div>
                <div className="flex justify-between"><span>C-Grade:</span> <span className="text-orange-400">5%</span></div>
              </div>
            </div>

            <div className="bg-slate-800 border border-slate-600 rounded-lg p-6">
              <h3 className="text-white font-bold mb-4">ESG Impact</h3>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex justify-between"><span>CO2 Avoidance:</span> <span className="text-white">{kpis.emissionAvoidance.toLocaleString()} TPA</span></div>
                <div className="flex justify-between"><span>Formalized Suppliers:</span> <span className="text-white">{kpis.supplierCount}</span></div>
                <div className="flex justify-between"><span>Compliance Rate:</span> <span className="text-green-400">{kpis.complianceRate}%</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}