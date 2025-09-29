import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Hash, Book, Calendar, Edit } from 'lucide-react';

const ProfilePage = () => {
  const { user } = useAuth();

  const profileDetails = [
    { label: 'Full Name', value: user?.name, icon: User },
    { label: 'Email Address', value: user?.email, icon: Mail },
    { label: 'Roll Number', value: user?.rollNumber, icon: Hash },
    { label: 'Course', value: user?.course || 'Not Specified', icon: Book },
    { label: 'Year', value: user?.year || 'Not Specified', icon: Calendar },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <h1 className="text-3xl font-bold mb-8 text-white">Student Profile</h1>

      <div className="bg-gray-800/50 p-8 rounded-xl border border-cyan-500/20">
        <div className="flex flex-col md:flex-row items-center md:space-x-8">
          <div className="relative mb-6 md:mb-0">
            <div className="w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-5xl font-bold text-white">
              {user?.name.charAt(0)}
            </div>
            <div className="absolute bottom-0 right-0 bg-gray-700 p-2 rounded-full border-2 border-gray-800">
              <Edit className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-white">{user?.name}</h2>
            <p className="text-lg text-cyan-400">{user?.course || 'Student'}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-8">
          <h3 className="text-xl font-semibold mb-6 text-white">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {profileDetails.map((detail, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="p-3 bg-gray-700 rounded-lg">
                  <detail.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">{detail.label}</p>
                  <p className="font-semibold text-white">{detail.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-8 text-right">
          <button className="bg-cyan-500/80 text-white font-semibold py-2 px-6 rounded-lg hover:bg-cyan-500 transition-colors flex items-center gap-2 ml-auto">
            <Edit className="w-4 h-4" />
            Edit Profile
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePage;
