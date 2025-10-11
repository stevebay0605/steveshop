import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { updateUserProfile } from '../services/api.js';
import { toast } from 'react-toastify';
import { User, Mail, Edit3, Save } from 'lucide-react';

function Profile() {
  const { user, loadUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateUserProfile(formData);
      await loadUser();
      toast.success('Profil mis à jour avec succès !');
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors de la mise à jour');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Mon Profil</h1>
            <p className="text-gray-600">Gérez vos informations personnelles</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Summary Card */}
            <div className="lg:col-span-1">
              <div className="card bg-white shadow-xl border border-gray-200">
                <div className="card-body text-center">
                  <div className="avatar mb-4">
                    <div className="w-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                      <User className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {user?.first_name} {user?.last_name}
                  </h3>
                  <p className="text-gray-500">{user?.username}</p>
                  <div className="mt-4">
                    <div className="badge badge-primary">Membre actif</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Form Card */}
            <div className="lg:col-span-2">
              <div className="card bg-white shadow-xl border border-gray-200">
                <div className="card-body">
                  <div className="flex items-center mb-6">
                    <Edit3 className="w-6 h-6 text-blue-600 mr-2" />
                    <h2 className="card-title text-2xl text-gray-800">Informations personnelles</h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium text-gray-700">Prénom</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="first_name"
                            className="input input-bordered pl-10 w-full focus:ring-2 focus:ring-blue-500"
                            value={formData.first_name}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium text-gray-700">Nom</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="last_name"
                            className="input input-bordered pl-10 w-full focus:ring-2 focus:ring-blue-500"
                            value={formData.last_name}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-gray-700">Email</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          className="input input-bordered pl-10 w-full focus:ring-2 focus:ring-blue-500"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-gray-700">Nom d'utilisateur</span>
                      </label>
                      <input
                        type="text"
                        className="input input-bordered bg-gray-50 cursor-not-allowed"
                        value={user?.username}
                        disabled
                      />
                      <label className="label">
                        <span className="label-text-alt text-gray-500">Le nom d'utilisateur ne peut pas être modifié</span>
                      </label>
                    </div>

                    <div className="card-actions justify-end pt-4">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg px-8 hover:bg-blue-600 transition-colors"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="loading loading-spinner loading-sm mr-2"></span>
                            Mise à jour...
                          </>
                        ) : (
                          <>
                            <Save className="w-5 h-5 mr-2" />
                            Mettre à jour
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;