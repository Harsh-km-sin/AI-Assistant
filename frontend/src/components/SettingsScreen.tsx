import { Upload, Eye, EyeOff, Check, X, Globe, Bell, Lock, Shield, Mic, Layout, Link2, HelpCircle, Info } from 'lucide-react';
import { useState } from 'react';

export function SettingsScreen() {
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'account' | 'voice' | 'display' | 'integration' | 'support'>('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  
  // Profile states
  const [name, setName] = useState('John Anderson');
  const [email, setEmail] = useState('john.anderson@oceanai.com');
  const [phone, setPhone] = useState('+1 (555) 123-4567');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // Preferences states
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState('en');
  const [fontSize, setFontSize] = useState('medium');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  
  // Account states
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [dataSharing, setDataSharing] = useState(false);
  const [activityVisible, setActivityVisible] = useState(true);
  
  // Voice states
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [wakeWord, setWakeWord] = useState('Hey Ocean');
  const [micSensitivity, setMicSensitivity] = useState(75);
  const [isTesting, setIsTesting] = useState(false);
  
  // Display states
  const [sidebarWidth, setSidebarWidth] = useState(240);
  const [defaultPage, setDefaultPage] = useState('voice-chat');
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  const tabs = [
    { id: 'profile' as const, label: 'User Profile', icon: <Shield className="w-4 h-4" /> },
    { id: 'preferences' as const, label: 'Preferences', icon: <Layout className="w-4 h-4" /> },
    { id: 'account' as const, label: 'Account', icon: <Lock className="w-4 h-4" /> },
    { id: 'voice' as const, label: 'Voice Commands', icon: <Mic className="w-4 h-4" /> },
    { id: 'display' as const, label: 'Display & Layout', icon: <Layout className="w-4 h-4" /> },
    { id: 'integration' as const, label: 'Integrations', icon: <Link2 className="w-4 h-4" /> },
    { id: 'support' as const, label: 'Support & About', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  const handleTestMic = () => {
    setIsTesting(true);
    setTimeout(() => setIsTesting(false), 3000);
  };

  return (
    <div className="flex-1 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Tabs Navigation */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm mb-6 p-2 flex gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="space-y-6">
          {/* USER PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile Picture */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Profile Picture</h3>
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl">
                    JA
                  </div>
                  <div className="flex-1">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                      <Upload className="w-4 h-4" />
                      Upload New Picture
                    </button>
                    <p className="text-slate-500 text-xs mt-2">JPG, PNG or GIF. Max size 2MB.</p>
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Personal Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Change Password */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Change Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-700 mb-2">Current Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-4 py-3 pr-12 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-700 mb-2">New Password</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-4 py-3 pr-12 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Update Password
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PREFERENCES TAB */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              {/* Theme Selection */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Theme</h3>
                <div className="flex gap-4">
                  <button
                    onClick={() => setTheme('light')}
                    className={`flex-1 p-4 border-2 rounded-lg transition-all ${
                      theme === 'light'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-slate-800 mb-2">Light Mode</div>
                    <div className="text-slate-500 text-sm">Clean and bright interface</div>
                  </button>
                  <button
                    onClick={() => setTheme('dark')}
                    className={`flex-1 p-4 border-2 rounded-lg transition-all ${
                      theme === 'dark'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-slate-800 mb-2">Dark Mode</div>
                    <div className="text-slate-500 text-sm">Easy on the eyes</div>
                  </button>
                </div>
              </div>

              {/* Language Settings */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Language</h3>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="en">English (US)</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                  <option value="zh">中文</option>
                  <option value="ja">日本語</option>
                </select>
              </div>

              {/* Font Size */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Font Size (Lexend)</h3>
                <div className="grid grid-cols-3 gap-3">
                  {['small', 'medium', 'large'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setFontSize(size)}
                      className={`p-4 border-2 rounded-lg transition-all capitalize ${
                        fontSize === size
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notification Preferences */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Notifications</h3>
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-slate-600" />
                      <div>
                        <div className="text-slate-800 text-sm">Email Notifications</div>
                        <div className="text-slate-500 text-xs">Receive updates via email</div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={emailNotifications}
                      onChange={(e) => setEmailNotifications(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                  </label>
                  <label className="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-slate-600" />
                      <div>
                        <div className="text-slate-800 text-sm">Push Notifications</div>
                        <div className="text-slate-500 text-xs">Receive browser notifications</div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={pushNotifications}
                      onChange={(e) => setPushNotifications(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* ACCOUNT TAB */}
          {activeTab === 'account' && (
            <div className="space-y-6">
              {/* Subscription */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Subscription Plan</h3>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <div>
                    <div className="text-slate-800">Professional Plan</div>
                    <div className="text-slate-600 text-sm mt-1">$49/month · Renews on Jan 15, 2026</div>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Manage Plan
                  </button>
                </div>
              </div>

              {/* Security Settings */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Security</h3>
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-slate-600" />
                      <div>
                        <div className="text-slate-800 text-sm">Two-Factor Authentication</div>
                        <div className="text-slate-500 text-xs">Add an extra layer of security</div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={twoFactorEnabled}
                      onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                  </label>
                  <div className="p-4 border border-slate-200 rounded-lg">
                    <div className="text-slate-800 text-sm mb-3">Active Login Sessions</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                        <div>
                          <div className="text-slate-700">Current Session</div>
                          <div className="text-slate-500 text-xs">Chrome on MacOS · Active now</div>
                        </div>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Privacy Settings */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Privacy</h3>
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-slate-600" />
                      <div>
                        <div className="text-slate-800 text-sm">Data Sharing</div>
                        <div className="text-slate-500 text-xs">Share usage data for improvements</div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={dataSharing}
                      onChange={(e) => setDataSharing(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                  </label>
                  <label className="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Eye className="w-5 h-5 text-slate-600" />
                      <div>
                        <div className="text-slate-800 text-sm">Activity Visibility</div>
                        <div className="text-slate-500 text-xs">Show your activity status</div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={activityVisible}
                      onChange={(e) => setActivityVisible(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* VOICE COMMANDS TAB */}
          {activeTab === 'voice' && (
            <div className="space-y-6">
              {/* Enable Voice Commands */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Voice Commands</h3>
                <label className="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Mic className="w-5 h-5 text-slate-600" />
                    <div>
                      <div className="text-slate-800 text-sm">Enable Voice Commands</div>
                      <div className="text-slate-500 text-xs">Use voice to interact with Ocean AI</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={voiceEnabled}
                    onChange={(e) => setVoiceEnabled(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                </label>
              </div>

              {/* Wake Word Configuration */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Wake Word</h3>
                <div>
                  <label className="block text-sm text-slate-700 mb-2">Custom Wake Phrase</label>
                  <input
                    type="text"
                    value={wakeWord}
                    onChange={(e) => setWakeWord(e.target.value)}
                    disabled={!voiceEnabled}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-100 disabled:text-slate-400"
                  />
                  <p className="text-slate-500 text-xs mt-2">Say this phrase to activate voice commands</p>
                </div>
              </div>

              {/* Microphone Test */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Microphone Test</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-700 mb-3">Sensitivity</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={micSensitivity}
                        onChange={(e) => setMicSensitivity(parseInt(e.target.value))}
                        disabled={!voiceEnabled}
                        className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
                      />
                      <span className="text-slate-700 text-sm min-w-[45px]">{micSensitivity}%</span>
                    </div>
                  </div>
                  <button
                    onClick={handleTestMic}
                    disabled={!voiceEnabled || isTesting}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm disabled:bg-slate-300 disabled:cursor-not-allowed"
                  >
                    {isTesting ? 'Testing...' : 'Test Microphone'}
                  </button>
                  {isTesting && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 text-green-700 text-sm">
                        <Check className="w-4 h-4" />
                        <span>Microphone is working correctly!</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* DISPLAY & LAYOUT TAB */}
          {activeTab === 'display' && (
            <div className="space-y-6">
              {/* Sidebar Customization */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Sidebar Width</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="200"
                      max="320"
                      value={sidebarWidth}
                      onChange={(e) => setSidebarWidth(parseInt(e.target.value))}
                      className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-slate-700 text-sm min-w-[60px]">{sidebarWidth}px</span>
                  </div>
                  <p className="text-slate-500 text-xs">Adjust the width of the navigation sidebar</p>
                </div>
              </div>

              {/* Default Landing Page */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Default Landing Page</h3>
                <select
                  value={defaultPage}
                  onChange={(e) => setDefaultPage(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="dashboard">Dashboard</option>
                  <option value="voice-chat">Voice Command & Chat</option>
                  <option value="invoices">Invoices</option>
                  <option value="payments">Payments</option>
                  <option value="shipments">Shipments</option>
                  <option value="suppliers">Suppliers</option>
                  <option value="inventory">Inventory</option>
                  <option value="customers">Customers</option>
                </select>
              </div>

              {/* Animation Effects */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Animations</h3>
                <label className="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Layout className="w-5 h-5 text-slate-600" />
                    <div>
                      <div className="text-slate-800 text-sm">Enable Animation Effects</div>
                      <div className="text-slate-500 text-xs">Includes voice icon motion and transitions</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={animationsEnabled}
                    onChange={(e) => setAnimationsEnabled(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                </label>
              </div>
            </div>
          )}

          {/* INTEGRATION TAB */}
          {activeTab === 'integration' && (
            <div className="space-y-6">
              {/* Linked Accounts */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Linked Accounts</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Globe className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-slate-800 text-sm">Google Calendar</div>
                        <div className="text-slate-500 text-xs">john.anderson@gmail.com</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors text-sm">
                      Disconnect
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Globe className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="text-slate-800 text-sm">Email Integration</div>
                        <div className="text-slate-500 text-xs">Not connected</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                      Connect
                    </button>
                  </div>
                </div>
              </div>

              {/* API Keys */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-800">API Keys</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Generate New Key
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-slate-800 text-sm">Production Key</div>
                      <button className="text-slate-500 hover:text-red-600 transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="font-mono text-slate-600 text-xs bg-slate-50 p-2 rounded">
                      sk_live_51H7...9f2k
                    </div>
                    <div className="text-slate-500 text-xs mt-2">Created on Nov 15, 2024</div>
                  </div>
                </div>
              </div>

              {/* Access Tokens */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Access Tokens</h3>
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-start gap-2 text-amber-800 text-sm">
                    <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="mb-1">Keep your tokens secure</div>
                      <div className="text-xs text-amber-700">Never share tokens or expose them in client-side code</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUPPORT & ABOUT TAB */}
          {activeTab === 'support' && (
            <div className="space-y-6">
              {/* Help & Support */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Help & Support</h3>
                <div className="space-y-3">
                  <a
                    href="#"
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-slate-600" />
                      <span className="text-slate-800 text-sm">Frequently Asked Questions</span>
                    </div>
                    <span className="text-slate-400">→</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-slate-600" />
                      <span className="text-slate-800 text-sm">Contact Support</span>
                    </div>
                    <span className="text-slate-400">→</span>
                  </a>
                </div>
              </div>

              {/* Version Information */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Version Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                    <span className="text-slate-600 text-sm">App Version</span>
                    <span className="text-slate-800 text-sm">2.4.1</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                    <span className="text-slate-600 text-sm">Last Updated</span>
                    <span className="text-slate-800 text-sm">November 20, 2025</span>
                  </div>
                </div>
                <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  Check for Updates
                </button>
              </div>

              {/* Legal & Privacy */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-slate-800 mb-4">Legal & Privacy</h3>
                <div className="space-y-3">
                  <a
                    href="#"
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-slate-800 text-sm">Terms of Service</span>
                    <span className="text-slate-400">→</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-slate-800 text-sm">Privacy Policy</span>
                    <span className="text-slate-400">→</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-slate-800 text-sm">Cookie Policy</span>
                    <span className="text-slate-400">→</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Save Button */}
        <div className="mt-6 flex justify-end">
          <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}