import React, { useState, useEffect, useMemo } from 'react';
import { auth, db, signInWithGoogle } from '../lib/firebase';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { collection, query, onSnapshot, doc, getDoc, setDoc, deleteDoc, orderBy } from 'firebase/firestore';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Download, Trash2, LogOut, ShieldCheck, Mail, Globe, MapPin, Calendar, Clock, Filter, X } from 'lucide-react';
import { Lead, OperationType } from '../types';
import { handleFirestoreError, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const AUTHORIZED_EMAILS = ['vengadesh.100@gmail.com'];

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');
  const navigate = useNavigate();

  // Auth Handling
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Check if authorized
        const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
        if (adminDoc.exists() || AUTHORIZED_EMAILS.includes(currentUser.email || '')) {
          setIsAdmin(true);
          // If not in firestore yet, add it
          if (!adminDoc.exists()) {
            await setDoc(doc(db, 'admins', currentUser.uid), { email: currentUser.email });
          }
        } else {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Fetch Leads
  useEffect(() => {
    if (!isAdmin) return;

    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const leadsData: Lead[] = [];
      snapshot.forEach((doc) => {
        leadsData.push({ id: doc.id, ...doc.data() } as Lead);
      });
      setLeads(leadsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'leads');
    });

    return unsubscribe;
  }, [isAdmin]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      await deleteDoc(doc(db, 'leads', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `leads/${id}`);
    }
  };

  const handleExport = () => {
    const headers = ['Name', 'Email', 'Mobile', 'Country', 'State', 'Date'];
    const csvContent = [
      headers.join(','),
      ...leads.map(lead => [
        `"${lead.name}"`,
        `"${lead.email}"`,
        `"${lead.mobile || ''}"`,
        `"${lead.country}"`,
        `"${lead.state || ''}"`,
        `"${lead.createdAt?.toDate().toLocaleString() || ''}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = 
        lead.name.toLowerCase().includes(search.toLowerCase()) || 
        lead.email.toLowerCase().includes(search.toLowerCase());
      const matchesCountry = countryFilter === 'All' || lead.country === countryFilter;
      return matchesSearch && matchesCountry;
    });
  }, [leads, search, countryFilter]);

  const countries = useMemo(() => {
    const c = new Set(leads.map(l => l.country));
    return ['All', ...Array.from(c)];
  }, [leads]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf7f2]">
        <div className="w-12 h-12 border-4 border-[#c8973a] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf7f2] px-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-[#faf7f2] rounded-2xl flex items-center justify-center mx-auto text-[#c8973a]">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-serif mb-2">Admin Dashboard</h1>
            <p className="text-sm text-black/50">Restricted access. Please sign in with your authorized Google account.</p>
          </div>
          <button 
            onClick={signInWithGoogle}
            className="w-full flex items-center justify-center gap-3 bg-white border-2 border-black/5 p-4 rounded-xl font-bold hover:bg-[#faf7f2] transition-colors"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/hf/google.svg" alt="Google" className="w-5 h-5" />
            Sign in with Google
          </button>
          <Link to="/" className="block text-xs text-[#c8973a] font-medium hover:underline">Back to Landing Page</Link>
        </div>
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf7f2] px-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto text-red-500">
            <X className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-serif mb-2">Access Denied</h1>
            <p className="text-sm text-black/50">The account <strong>{user.email}</strong> is not authorized to access this dashboard.</p>
          </div>
          <button 
            onClick={() => signOut(auth)}
            className="w-full bg-black text-white p-4 rounded-xl font-bold hover:opacity-90 transition-opacity"
          >
            Sign Out & Try Another
          </button>
          <Link to="/" className="block text-xs text-[#c8973a] font-medium hover:underline">Back to Landing Page</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#0f0e0d]">
      {/* Header */}
      <header className="bg-white border-b border-black/5 px-6 py-4 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0f0e0d] rounded-xl flex items-center justify-center text-[#c8973a]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight">Lead Dashboard</h1>
              <p className="text-[10px] text-black/40 font-bold uppercase tracking-widest leading-none">POD Freedom Funnel</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold">{user.displayName || "Admin User"}</p>
              <p className="text-xs text-black/40">{user.email}</p>
            </div>
            <button 
              onClick={() => signOut(auth)}
              className="p-2.5 rounded-xl border border-black/5 hover:bg-black hover:text-white transition-all group"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {/* Stats & Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
            <p className="text-xs font-bold text-black/40 uppercase tracking-widest mb-1">Total Leads</p>
            <p className="text-4xl font-serif font-bold text-[#c8973a]">{leads.length}</p>
          </div>
          
          {/* Controls */}
          <div className="md:col-span-2 flex flex-col md:flex-row gap-4 items-end">
            <div className="w-full relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/20 group-focus-within:text-[#c8973a] transition-colors" />
              <input 
                type="text" 
                placeholder="Search leads by name or email..."
                className="w-full bg-white border border-black/5 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:border-[#c8973a] outline-none transition-all shadow-sm"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="w-full md:w-64 relative group">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/20" />
              <select 
                className="w-full bg-white border border-black/5 rounded-xl py-3.5 pl-10 pr-4 text-sm focus:border-[#c8973a] outline-none transition-all shadow-sm appearance-none"
                value={countryFilter}
                onChange={e => setCountryFilter(e.target.value)}
              >
                {countries.map(c => <option key={c} value={c}>{c === 'All' ? 'Filter by Country' : c}</option>)}
              </select>
            </div>
            <button 
              onClick={handleExport}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#0f0e0d] text-white py-3.5 px-6 rounded-xl font-bold hover:scale-[1.02] transition-transform shadow-lg"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-black/5 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#faf7f2] border-b border-black/5">
                  <th className="px-6 py-4 text-xs font-bold text-black/40 uppercase tracking-widest">Lead Info</th>
                  <th className="px-6 py-4 text-xs font-bold text-black/40 uppercase tracking-widest">Location</th>
                  <th className="px-6 py-4 text-xs font-bold text-black/40 uppercase tracking-widest">Timestamp</th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-black/40 uppercase tracking-widest">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                <AnimatePresence mode='popLayout'>
                  {filteredLeads.map((lead) => (
                    <motion.tr 
                      key={lead.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="hover:bg-[#faf7f2]/50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#c8973a]/10 flex items-center justify-center text-[#9a6e1f] font-bold text-sm">
                            {lead.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-sm">{lead.name}</p>
                            <div className="flex items-center gap-2 text-xs text-black/40">
                              <Mail className="w-3 h-3" />
                              {lead.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs font-medium">
                            <Globe className="w-3 h-3 text-[#c8973a]" />
                            {lead.country}
                          </div>
                          {lead.state && (
                            <div className="flex items-center gap-2 text-xs text-black/40">
                              <MapPin className="w-3 h-3" />
                              {lead.state}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs font-medium">
                            <Calendar className="w-3 h-3 text-black/20" />
                            {lead.createdAt?.toDate().toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-black/40">
                            <Clock className="w-3 h-3 text-black/20" />
                            {lead.createdAt?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => handleDelete(lead.id)}
                          className="p-2 text-black/20 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                          title="Delete Lead"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-20 text-center text-black/30 text-sm italic">
                      No leads found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
