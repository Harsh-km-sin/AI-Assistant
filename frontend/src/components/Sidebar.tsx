import { 
  LayoutDashboard, 
  Clock, 
  FileText, 
  CreditCard, 
  BarChart3,
  Users,
  UserPlus,
  Settings,
  UserCog,
  HelpCircle,
  TrendingUp,
  ChevronLeft
} from 'lucide-react';
import { Button } from './ui/button';

interface NavItem {
  icon: React.ElementType;
  label: string;
  badge?: number;
  active?: boolean;
}

interface NavSection {
  title?: string;
  items: NavItem[];
}

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const navSections: NavSection[] = [
    {
      items: [
        { icon: LayoutDashboard, label: 'Dashboard', active: true },
        { icon: Clock, label: 'Pending Tasks' },
        { icon: FileText, label: 'Supplier Invoice' },
        { icon: CreditCard, label: 'Payments' },
      ]
    },
    {
      title: 'Data',
      items: [
        { icon: BarChart3, label: 'Sales', badge: 12 },
        { icon: Users, label: 'Suppliers', badge: 26 },
      ]
    },
    {
      title: 'Team Settings',
      items: [
        { icon: Settings, label: 'Configurations' },
        { icon: UserCog, label: 'User Management' },
        { icon: HelpCircle, label: 'Help' },
      ]
    }
  ];

  return (
    <aside 
      className={`bg-white border-r border-slate-200/80 transition-all duration-300 ${
        isCollapsed ? 'w-[72px]' : 'w-[280px]'
      }`}
    >
      <nav className="p-4 space-y-6">
        {/* Toggle Button */}
        <div className={`flex ${isCollapsed ? 'justify-center' : 'justify-end'} mb-2`}>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="hover:bg-slate-100 rounded-lg w-8 h-8"
          >
            <ChevronLeft className={`w-4 h-4 text-slate-600 transition-transform duration-300 ${
              isCollapsed ? 'rotate-180' : ''
            }`} />
          </Button>
        </div>

        {navSections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            {section.title && !isCollapsed && (
              <h3 className="px-3 mb-2 text-xs text-slate-400 uppercase tracking-wider">
                {section.title}
              </h3>
            )}
            <ul className="space-y-1">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <li key={itemIndex}>
                    <button
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group ${
                        item.active
                          ? "bg-blue-50 text-blue-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      } ${isCollapsed ? 'justify-center' : ''}`}
                      title={isCollapsed ? item.label : undefined}
                    >
                      <Icon className={`w-4 h-4 flex-shrink-0 ${
                        item.active ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
                      }`} />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          {item.badge && (
                            <span className="px-2 py-0.5 text-xs bg-slate-100 text-slate-600 rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}