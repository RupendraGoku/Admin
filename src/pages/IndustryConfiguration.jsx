import { useState, useEffect } from "react";
import { Settings, Save, RotateCcw, Download, Upload, Palette, ToggleLeft, ToggleRight, Edit2, GripVertical } from "lucide-react";
import { IndustryConfigManager } from "../services/industryConfigManager";
import { useAuth } from "../providers/AuthProvider";
import { useCan } from "../permissions/useCan";
import { AuditLogger } from "../services/auditLogger";

export default function IndustryConfiguration() {
  const [config, setConfig] = useState({});
  const [activeTab, setActiveTab] = useState('modules');
  const [unsavedChanges, setUnsavedChanges] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [editingModule, setEditingModule] = useState(null);
  
  const { user } = useAuth();
  const { can } = useCan();

  useEffect(() => {
    loadConfig();
    
    const handleConfigChange = () => {
      loadConfig();
    };
    
    IndustryConfigManager.addListener(handleConfigChange);
    return () => IndustryConfigManager.removeListener(handleConfigChange);
  }, []);

  const loadConfig = () => {
    setConfig(IndustryConfigManager.getConfig());
    setUnsavedChanges(false);
  };

  const updateConfig = (section, updates) => {
    setConfig(prev => ({
      ...prev,
      [section]: { ...prev[section], ...updates }
    }));
    setUnsavedChanges(true);
  };

  const saveChanges = () => {
    // Apply all changes
    Object.entries(config).forEach(([section, data]) => {
      if (section === 'modules') {
        Object.entries(data).forEach(([moduleId, moduleConfig]) => {
          IndustryConfigManager.updateModule(moduleId, moduleConfig);
        });
      } else if (section === 'roles') {
        Object.entries(data).forEach(([roleKey, label]) => {
          IndustryConfigManager.updateRole(roleKey, label);
        });
      } else if (section === 'branding') {
        IndustryConfigManager.updateBranding(data);
      } else if (section === 'features') {
        IndustryConfigManager.updateFeatures(data);
      }
    });
    
    AuditLogger.log('system.settings_change', { 
      sections: Object.keys(config),
      timestamp: new Date().toISOString()
    }, user);
    
    setUnsavedChanges(false);
  };

  const applyTemplate = (templateName) => {
    IndustryConfigManager.applyTemplate(templateName);
    AuditLogger.log('system.template_applied', { template: templateName }, user);
  };

  const resetToDefaults = () => {
    if (confirm('Are you sure you want to reset all configurations to defaults?')) {
      IndustryConfigManager.resetToDefaults();
      AuditLogger.log('system.config_reset', {}, user);
    }
  };

  const exportConfig = () => {
    IndustryConfigManager.exportConfig();
    AuditLogger.log('export.config', {}, user);
  };

  const importConfig = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const success = IndustryConfigManager.importConfig(e.target.result);
        if (success) {
          AuditLogger.log('system.config_imported', { filename: file.name }, user);
        }
      };
      reader.readAsText(file);
    }
  };

  if (!can('system.settings')) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-lg font-semibold mb-2">Access Restricted</h2>
        <p className="text-gray-600">You don't have permission to configure the system.</p>
      </div>
    );
  }

  const tabs = [
    { id: 'modules', label: 'Modules', icon: Settings },
    { id: 'roles', label: 'Roles', icon: Edit2 },
    { id: 'branding', label: 'Branding', icon: Palette },
    { id: 'templates', label: 'Templates', icon: Download }
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Industry Configuration
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Customize the system for your industry and business needs
          </p>
        </div>
        
        <div className="flex gap-2">
          {unsavedChanges && (
            <button
              onClick={saveChanges}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          )}
          
          <button
            onClick={exportConfig}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          
          <label className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
            <Upload className="w-4 h-4" />
            Import
            <input
              type="file"
              accept=".json"
              onChange={importConfig}
              className="hidden"
            />
          </label>
          
          <button
            onClick={resetToDefaults}
            className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="flex space-x-8">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {/* Modules Tab */}
        {activeTab === 'modules' && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Module Configuration
            </h3>
            
            <div className="grid gap-4">
              {Object.entries(config.modules || {}).map(([moduleId, moduleConfig]) => (
                <div
                  key={moduleId}
                  className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <GripVertical className="w-4 h-4 text-gray-400" />
                    <div>
                      <div className="flex items-center gap-2">
                        {editingModule === moduleId ? (
                          <input
                            type="text"
                            value={moduleConfig.label}
                            onChange={(e) => updateConfig('modules', {
                              [moduleId]: { ...moduleConfig, label: e.target.value }
                            })}
                            onBlur={() => setEditingModule(null)}
                            onKeyDown={(e) => e.key === 'Enter' && setEditingModule(null)}
                            className="font-medium bg-transparent border-b border-blue-500 focus:outline-none"
                            autoFocus
                          />
                        ) : (
                          <span
                            className="font-medium text-gray-900 dark:text-white cursor-pointer"
                            onClick={() => setEditingModule(moduleId)}
                          >
                            {moduleConfig.label}
                          </span>
                        )}
                        <Edit2 className="w-3 h-3 text-gray-400" />
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        Module ID: {moduleId}
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => updateConfig('modules', {
                      [moduleId]: { ...moduleConfig, enabled: !moduleConfig.enabled }
                    })}
                    className="flex items-center"
                  >
                    {moduleConfig.enabled ? (
                      <ToggleRight className="w-8 h-8 text-green-500" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-gray-400" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Roles Tab */}
        {activeTab === 'roles' && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Role Labels
            </h3>
            
            <div className="grid gap-4">
              {Object.entries(config.roles || {}).map(([roleKey, roleLabel]) => (
                <div
                  key={roleKey}
                  className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                      {roleKey}
                    </div>
                    {editingRole === roleKey ? (
                      <input
                        type="text"
                        value={roleLabel}
                        onChange={(e) => updateConfig('roles', { [roleKey]: e.target.value })}
                        onBlur={() => setEditingRole(null)}
                        onKeyDown={(e) => e.key === 'Enter' && setEditingRole(null)}
                        className="font-medium text-lg bg-transparent border-b border-blue-500 focus:outline-none w-full"
                        autoFocus
                      />
                    ) : (
                      <div
                        className="font-medium text-lg text-gray-900 dark:text-white cursor-pointer"
                        onClick={() => setEditingRole(roleKey)}
                      >
                        {roleLabel}
                      </div>
                    )}
                  </div>
                  
                  <Edit2 className="w-4 h-4 text-gray-400" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Branding Tab */}
        {activeTab === 'branding' && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Branding & Appearance
            </h3>
            
            <div className="grid gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Application Name
                </label>
                <input
                  type="text"
                  value={config.branding?.appName || ''}
                  onChange={(e) => updateConfig('branding', { appName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Primary Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={config.branding?.primaryColor || '#3B82F6'}
                    onChange={(e) => updateConfig('branding', { primaryColor: e.target.value })}
                    className="w-12 h-10 border border-gray-300 dark:border-gray-600 rounded"
                  />
                  <input
                    type="text"
                    value={config.branding?.primaryColor || '#3B82F6'}
                    onChange={(e) => updateConfig('branding', { primaryColor: e.target.value })}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Templates Tab */}
        {activeTab === 'templates' && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Industry Templates
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: 'manufacturing', name: 'Manufacturing', desc: 'Production, inventory, and supply chain management' },
                { id: 'retail', name: 'Retail', desc: 'Store management, sales, and customer service' },
                { id: 'saas', name: 'SaaS Platform', desc: 'User management, subscriptions, and billing' }
              ].map(template => (
                <div
                  key={template.id}
                  className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
                >
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                    {template.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {template.desc}
                  </p>
                  <button
                    onClick={() => applyTemplate(template.id)}
                    className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                  >
                    Apply Template
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}