import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  MapPin, 
  Calendar, 
  Edit2, 
  BookOpen, 
  Trophy, 
  Target, 
  Clock,
  Award,
  TrendingUp,
  Star,
  Sparkles,
  Zap,
  Flame,
  Shield,
  Rocket
} from "lucide-react";

export default function StudentProfile() {
  const [isEditing, setIsEditing] = useState(false);

  // Dynamic user data - can be passed as props
  const [userData, setUserData] = useState({
    name: "John Doe",
    role: "Learner",
    email: "john.doe@example.com",
    location: "San Francisco, CA",
    joinedDate: "January 2024",
    bio: "Passionate learner exploring new technologies and building awesome projects.",
    coins: 175,
    enrolledCourses: 3,
    completedCourses: 1,
    lessonsCompleted: 11,
    learningTime: "24h",
    skills: ["React", "JavaScript", "Python", "UI/UX"]
  });

  const [editForm, setEditForm] = useState(userData);

  const handleEdit = () => {
    setEditForm(userData);
    setIsEditing(true);
  };

  const handleSave = () => {
    setUserData(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(userData);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  const achievements = [
    { 
      icon: BookOpen, 
      title: "First Course", 
      locked: false,
      gradient: "from-blue-400 to-cyan-500"
    },
    { 
      icon: Target, 
      title: "Quick Learner", 
      locked: true,
      gradient: "from-purple-400 to-pink-500"
    },
    { 
      icon: Trophy, 
      title: "Course Master", 
      locked: true,
      gradient: "from-yellow-400 to-orange-500"
    },
    { 
      icon: Star, 
      title: "100 Coins", 
      locked: false,
      gradient: "from-green-400 to-emerald-500"
    }
  ];

  const stats = [
    {
      icon: BookOpen,
      label: "Enrolled Courses",
      value: userData.enrolledCourses,
      color: "from-blue-400 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50"
    },
    {
      icon: Trophy,
      label: "Completed",
      value: userData.completedCourses,
      color: "from-emerald-400 to-green-500",
      bgColor: "from-emerald-50 to-green-50"
    },
    {
      icon: Target,
      label: "Lessons Completed",
      value: userData.lessonsCompleted,
      color: "from-amber-400 to-orange-500",
      bgColor: "from-amber-50 to-orange-50"
    },
    {
      icon: Clock,
      label: "Learning Time",
      value: userData.learningTime,
      color: "from-purple-400 to-pink-500",
      bgColor: "from-purple-50 to-pink-50"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1729] py-8 px-4 sm:px-6 lg:px-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Profile Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden mb-8"
        >
          {/* Cover Banner with Mesh Gradient */}
          <div className="h-48 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"></div>
            
            {/* Floating particles */}
            <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full animate-ping"></div>
            <div className="absolute top-20 right-20 w-2 h-2 bg-white rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
            <div className="absolute bottom-10 left-1/3 w-2 h-2 bg-white rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
          </div>

          {/* Profile Info */}
          <div className="relative px-8 pb-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-20 mb-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
                {/* Avatar with glow effect */}
                <motion.div
                  whileHover={{ scale: 1.05, rotate: -5 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-pink-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative w-40 h-40 rounded-3xl bg-gradient-to-br from-blue-400 via-purple-500 to-pink-600 flex items-center justify-center text-white text-6xl font-bold shadow-2xl border-4 border-white/20">
                    {userData.name.charAt(0)}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center border-4 border-[#0a0e27]">
                      <Rocket className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </motion.div>
                
                <div className="text-center sm:text-left mb-4 sm:mb-2">
                  <div className="flex items-center gap-3 mb-2 justify-center sm:justify-start flex-wrap">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">
                      {userData.name}
                    </h1>
                  </div>
                  <p className="text-xl text-gray-300 capitalize">{userData.role}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center">
                {/* Coins Display */}
                <motion.div 
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-3 px-6 py-3 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 backdrop-blur-xl rounded-2xl border-2 border-amber-400/50 shadow-lg"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full blur-lg opacity-50"></div>
                    <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">{userData.coins}</div>
                    <div className="text-xs text-amber-200 font-semibold">Coins</div>
                  </div>
                </motion.div>

                {!isEditing ? (
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleEdit}
                    className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-blue-500/50 transition-all flex items-center gap-2 border border-blue-400/50"
                  >
                    <Edit2 className="w-5 h-5" />
                    Edit Profile
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCancel}
                    className="px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-bold rounded-2xl hover:bg-white/20 transition-all flex items-center gap-2"
                  >
                    Cancel
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* About Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-xl p-8"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">About</h2>
              </div>
              
              {!isEditing ? (
                <>
                  <p className="text-gray-300 mb-6 leading-relaxed">{userData.bio}</p>
                  
                  <div className="space-y-3">
                    <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3 text-gray-300 p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-sm">{userData.email}</span>
                    </motion.div>
                    
                    <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3 text-gray-300 p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-sm">{userData.location}</span>
                    </motion.div>
                    
                    <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3 text-gray-300 p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-sm">Joined {userData.joinedDate}</span>
                    </motion.div>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:border-blue-400 focus:outline-none text-white bg-white/5 backdrop-blur-xl"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Bio</label>
                      <textarea
                        value={editForm.bio}
                        onChange={(e) => handleChange('bio', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:border-blue-400 focus:outline-none text-white bg-white/5 backdrop-blur-xl min-h-[100px]"
                        placeholder="Tell us about yourself..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Location</label>
                      <input
                        type="text"
                        value={editForm.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:border-blue-400 focus:outline-none text-white bg-white/5 backdrop-blur-xl"
                      />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="w-full mt-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2"
                  >
                    <Shield className="w-5 h-5" />
                    Save Changes
                  </motion.button>
                </>
              )}
            </motion.div>

            {/* Skills Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-xl p-8"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">Skills</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {userData.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-xl border-2 border-blue-400/50 rounded-xl text-blue-300 font-semibold text-sm hover:border-blue-400 hover:from-blue-500/30 hover:to-purple-500/30 transition-all cursor-pointer shadow-lg"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Learning Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Learning Stats</h2>
                </div>
                <div className="flex items-center gap-2 text-gray-400 bg-white/5 px-4 py-2 rounded-full backdrop-blur-xl">
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span className="text-sm font-medium">Your Progress</span>
                </div>
              </div>

              {userData.enrolledCourses === 0 ? (
                <div className="text-center py-16">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="relative w-32 h-32 mx-auto mb-6"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl blur-2xl opacity-50"></div>
                    <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-2xl">
                      <BookOpen className="w-16 h-16 text-white" />
                    </div>
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-3">
                    Start Your Learning Journey
                  </h3>
                  <p className="text-gray-400 mb-8 max-w-md mx-auto text-lg">
                    You haven't enrolled in any courses yet. Browse our catalog and start learning something new today!
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-blue-500/50 transition-all border border-blue-400/50"
                  >
                    Browse Courses
                  </motion.button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`bg-gradient-to-br ${stat.bgColor} backdrop-blur-xl rounded-2xl p-6 border-2 border-white/20 hover:border-white/40 transition-all cursor-pointer shadow-xl`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                          <stat.icon className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <div className="text-4xl font-bold text-gray-900 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm font-medium text-gray-600">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Achievements Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">Achievements</h2>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.title}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`text-center p-6 rounded-2xl transition-all cursor-pointer ${
                      achievement.locked
                        ? 'bg-white/5 backdrop-blur-xl border border-white/10 opacity-50'
                        : 'bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border-2 border-white/30 shadow-lg'
                    }`}
                  >
                    <div className={`relative w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                      achievement.locked
                        ? 'bg-white/10'
                        : `bg-gradient-to-br ${achievement.gradient} shadow-xl`
                    }`}>
                      {!achievement.locked && (
                        <div className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} rounded-2xl blur-xl opacity-50`}></div>
                      )}
                      <achievement.icon className={`w-10 h-10 relative z-10 ${
                        achievement.locked ? 'text-gray-600' : 'text-white'
                      }`} />
                    </div>
                    <p className={`text-sm font-semibold ${
                      achievement.locked ? 'text-gray-500' : 'text-white'
                    }`}>
                      {achievement.title}
                    </p>
                  </motion.div>
                ))}
              </div>

              {userData.enrolledCourses === 0 && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center text-gray-400 text-sm mt-6 bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                >
                  🎯 Complete courses to unlock achievements and earn rewards!
                </motion.p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}