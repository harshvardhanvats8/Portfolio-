import { useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { collection, query, orderBy, onSnapshot, getDocs } from 'firebase/firestore';
import { LogOut, Trash2 } from 'lucide-react';

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [contacts, setContacts] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        fetchContacts();
      }
    });
    return unsubscribe;
  }, []);

  const fetchContacts = () => {
    const q = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'));
    onSnapshot(q, (snapshot) => {
      setContacts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 pt-20">
        <div className="max-w-md w-full bg-slate-900 border border-white/10 p-8 rounded-3xl">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Admin Login</h2>
          {error && <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-4 text-sm">{error}</div>}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <button type="submit" className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-500 transition-colors">
              Login
            </button>
          </form>
          <p className="text-xs text-slate-500 mt-6 text-center">
            Note: You must set up an admin user in Firebase Authentication first.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-28 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors text-sm"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Submissions */}
            <div className="bg-slate-900 border border-white/10 rounded-3xl p-6">
              <h2 className="text-xl font-bold text-white mb-6">Recent Messages</h2>
              {contacts.length === 0 ? (
                <p className="text-slate-400">No messages yet.</p>
              ) : (
                <div className="space-y-4">
                  {contacts.map(contact => (
                    <div key={contact.id} className="bg-white/5 border border-white/10 p-4 rounded-xl">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-white">{contact.name}</h3>
                          <a href={`mailto:${contact.email}`} className="text-indigo-400 text-sm hover:underline">{contact.email}</a>
                        </div>
                        <span className="text-xs text-slate-500">
                          {contact.createdAt?.toDate().toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm mt-3">{contact.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <div className="space-y-8">
             <div className="bg-slate-900 border border-white/10 rounded-3xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
                <p className="text-sm text-slate-400 mb-6">
                  Content management system is currently configured to read from static files. To make it dynamic, integrate Firestore for Projects, Skills, and Services collections.
                </p>
                <div className="space-y-3">
                   <button className="w-full py-2 px-4 bg-white/5 text-slate-300 rounded-lg hover:bg-white/10 transition-colors text-sm text-left border border-white/5">
                     + Add New Project (Coming Soon)
                   </button>
                   <button className="w-full py-2 px-4 bg-white/5 text-slate-300 rounded-lg hover:bg-white/10 transition-colors text-sm text-left border border-white/5">
                     + Update Skills (Coming Soon)
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
