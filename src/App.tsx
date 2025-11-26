import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  ComposedChart,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';
import {
  Bell,
  Settings,
  User,
  Cloud,
  MapPin,
  AlertTriangle,
  Activity,
  Users,
  HeartPulse,
  Stethoscope,
  Mic,
  FileText,
  X,
  PhoneCall,
  Sparkles,
  Loader2,
  FileOutput,
  ChevronRight,
  Sun,
  Layers,
  Globe,
  Cpu,
  Home,
  Wind,
  Thermometer,
  Droplets,
  Zap,
  Scan,
  Wifi,
  Tv,
  Fan,
  Lamp,
  Sofa,
  Bed,
  Utensils,
  Anchor,
  Trees,
  Music,
  TrendingUp,
  TrendingDown,
  Clock,
  Terminal,
  Database,
  ShieldAlert,
  MoveRight,
  Check,
  Trash2,
  MessageSquare,
  Info,
  Megaphone,
  Power,
  Moon,
  LogOut,
  Maximize2,
  Calendar,
  RefreshCw,
} from 'lucide-react';

// --- Gemini API Configuration ---
const apiKey = '';

// --- Mock Data (Static) ---

const ageDistributionData = [
  { name: '60-70岁', value: 85, percent: '33%' },
  { name: '71-80岁', value: 110, percent: '43%' },
  { name: '81-90岁', value: 45, percent: '18%' },
  { name: '90岁以上', value: 12, percent: '6%' },
];
const AGE_COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#ec4899'];

const healthRadarData = [
  { subject: '生理机能', A: 120, fullMark: 150 },
  { subject: '认知能力', A: 98, fullMark: 150 },
  { subject: '情绪状态', A: 86, fullMark: 150 },
  { subject: '睡眠质量', A: 99, fullMark: 150 },
  { subject: '社交活跃', A: 85, fullMark: 150 },
  { subject: '营养状况', A: 65, fullMark: 150 },
];

const serviceOrderData = [
  { name: '周一', 完成: 45, 响应: 12 },
  { name: '周二', 完成: 52, 响应: 10 },
  { name: '周三', 完成: 38, 响应: 15 },
  { name: '周四', 完成: 65, 响应: 8 },
  { name: '周五', 完成: 48, 响应: 11 },
  { name: '周六', 完成: 30, 响应: 18 },
  { name: '周日', 完成: 28, 响应: 20 },
];

const coreStats = [
  {
    label: '入住长者',
    val: 252,
    unit: '人',
    trend: '+2.4%',
    up: true,
    icon: Users,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    hoverBorder: 'group-hover:border-cyan-500/50',
  },
  {
    label: '今日服务',
    val: 86,
    unit: '单',
    trend: '+12%',
    up: true,
    icon: Activity,
    color: 'text-fuchsia-400',
    bg: 'bg-fuchsia-500/10',
    hoverBorder: 'group-hover:border-fuchsia-500/50',
  },
  {
    label: '平均响应',
    val: 5.2,
    unit: 'min',
    trend: '-1.8%',
    up: false,
    icon: Clock,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    hoverBorder: 'group-hover:border-amber-500/50',
  },
  {
    label: '设备在线',
    val: 99.8,
    unit: '%',
    trend: '0.0%',
    up: true,
    icon: Database,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    hoverBorder: 'group-hover:border-emerald-500/50',
  },
];

const healthAbnormalData = [
  {
    id: 'p1',
    name: '张大爷',
    room: 'A-202',
    type: '心率过速',
    value: 92,
    risk: '高',
    lastCheck: '10:20',
    detail: { age: 82, hr: 115, bp: '145/90' },
  },
  {
    id: 'p2',
    name: '李奶奶',
    room: 'B-105',
    type: '血压偏高',
    value: 85,
    risk: '中',
    lastCheck: '09:45',
    detail: { age: 79, hr: 78, bp: '160/100' },
  },
  {
    id: 'p3',
    name: '王大伯',
    room: 'A-101',
    type: '血氧偏低',
    value: 72,
    risk: '中',
    lastCheck: '11:05',
    detail: { age: 85, hr: 82, bp: '130/85' },
  },
  {
    id: 'p4',
    name: '赵阿姨',
    room: 'C-303',
    type: '体温异常',
    value: 60,
    risk: '低',
    lastCheck: '08:30',
    detail: { age: 76, hr: 88, bp: '125/80' },
  },
  {
    id: 'p5',
    name: '刘大爷',
    room: 'B-201',
    type: '睡眠不佳',
    value: 45,
    risk: '低',
    lastCheck: '07:15',
    detail: { age: 88, hr: 65, bp: '120/75' },
  },
];

const occupancyData = [
  { name: 'A栋', rate: 85, full: 100 },
  { name: 'B栋', rate: 62, full: 100 },
  { name: 'C栋', rate: 45, full: 100 },
];

const systemLogs = [
  '[SYSTEM] 核心节点 CN-ZUNYI-01 同步完成 (延迟 1ms)',
  '[AI-CORE] 神经网络模型 v4.2.0 实时迭代中...',
  '[ALERT] B栋-101 跌倒预警已解除 (误报确认)',
  '[DEVICE] 203号 智能床垫 固件OTA升级成功',
  '[ACCESS] 访客登记: 李某某 (关联: A-202)',
  '[ENV] 室内空气质量指数 AQI: 35 (优)',
  '[NETWORK] 5G 链路信号强度: -65dBm (极佳)',
];

const announcements = [
  {
    id: 1,
    date: '2023-10-27',
    title: '系统版本更新 v7.0 Turbo',
    content: '渲染引擎升级，全息视觉动效帧率解锁。',
  },
  {
    id: 2,
    date: '2023-10-26',
    title: '消防演练通知',
    content: '本周五下午 14:00 将进行全院消防演练，请各部门做好准备。',
  },
  {
    id: 3,
    date: '2023-10-25',
    title: '流感疫苗接种安排',
    content: '医疗部将于下周一开始为入住长者提供免费流感疫苗接种。',
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    type: 'alert',
    title: '跌倒报警解除',
    desc: 'B栋-101 洗手间，护工已确认安全。',
    time: '2分钟前',
    read: false,
  },
  {
    id: 2,
    type: 'system',
    title: '设备离线警告',
    desc: 'C栋-305 智能网关失去连接超过 5 分钟。',
    time: '15分钟前',
    read: false,
  },
  {
    id: 3,
    type: 'info',
    title: '健康周报生成',
    desc: '上周全院健康分析报告已生成，点击查看。',
    time: '1小时前',
    read: false,
  },
  {
    id: 4,
    type: 'access',
    title: '访客预约提醒',
    desc: '李女士 (A-202 家属) 预约今日 14:00 探视。',
    time: '2小时前',
    read: true,
  },
  {
    id: 5,
    type: 'system',
    title: '系统维护通知',
    desc: '系统将于今晚 02:00 进行例行维护。',
    time: '5小时前',
    read: true,
  },
];

// --- Safe Room Data (Using Standard Icons) ---
const INITIAL_ROOM_DATA = [
  {
    id: 'living',
    name: '智能客厅',
    env: { temp: 23.5, humidity: 45, lux: 320 },
    status: 'active',
    occupant: '张大爷',
    activity: '看电视',
    icon: Sofa,
    color: 'cyan',
    devices: [
      { name: '智能电视', on: true, icon: Tv, status: 'CCTV-1' },
      { name: '净化器', on: true, icon: Wind, status: 'Auto' },
      { name: '主灯光', on: true, icon: Lamp, status: 'ON' },
    ],
  },
  {
    id: 'bedroom',
    name: '主卧室',
    env: { temp: 24.0, humidity: 50, lux: 50 },
    status: 'normal',
    occupant: '无人',
    activity: '空闲',
    icon: Bed,
    color: 'indigo',
    devices: [
      { name: '恒温空调', on: false, icon: Wind, status: '关闭' },
      { name: '生命体征', on: true, icon: Activity, status: '监测中' },
    ],
  },
  {
    id: 'kitchen',
    name: '智慧厨房',
    env: { temp: 26.2, humidity: 55, lux: 450 },
    status: 'warning',
    occupant: '无人',
    activity: '环境异常',
    alerts: ['烟雾波动'],
    icon: Utensils,
    color: 'orange',
    devices: [
      { name: '智控冰箱', on: true, icon: Zap, status: '-4°C' },
      {
        name: '烟感雷达',
        on: true,
        icon: ShieldAlert,
        status: '警戒',
        warning: true,
      },
    ],
  },
  {
    id: 'bath',
    name: '适老卫浴',
    env: { temp: 22.8, humidity: 88, lux: 200 },
    status: 'danger',
    occupant: '检测到跌倒',
    activity: '跌倒报警',
    alerts: ['重力异常'],
    icon: Anchor,
    color: 'red',
    devices: [
      { name: '浴霸', on: true, icon: Thermometer, status: '加热' },
      { name: '强力排气', on: true, icon: Fan, status: '强力' },
    ],
  },
  {
    id: 'garden',
    name: '阳光露台',
    env: { temp: 21.0, humidity: 40, lux: 8000 },
    status: 'normal',
    occupant: '李奶奶',
    activity: '晒太阳',
    icon: Trees,
    color: 'emerald',
    devices: [{ name: '环绕音响', on: true, icon: Music, status: '播放中' }],
  },
];

// --- Helper Functions ---
function generateECGData(points = 60, base = 50) {
  return Array.from({ length: points }, (_, i) => ({
    time: i,
    value: base + Math.random() * 15 + Math.sin(i * 0.5) * 5, // Smoother random data
  }));
}

// --- UI Components (Turbo Charged) ---

// 3D Tilt Card Component with Hyper Glow
const DashboardCard = ({
  title,
  children,
  className = '',
  action,
  onClick,
  delay = 0,
}) => (
  <div
    onClick={onClick}
    className={`
      relative overflow-hidden rounded-3xl p-[1px]
      transition-all duration-500 ease-out
      hover:scale-[1.02] hover:-translate-y-1
      ${className} 
      ${onClick ? 'cursor-pointer group/card' : ''}
    `}
    style={{
      animationDuration: '0.6s',
      animationFillMode: 'both',
      animationDelay: `${delay}ms`,
      animationName: 'slideUpFade',
    }}
  >
    {/* Dynamic Border Gradient - Rotating */}
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 via-purple-500/30 to-blue-500/30 opacity-60 group-hover/card:opacity-100 blur-md transition-opacity duration-500"></div>

    {/* Glass Content */}
    <div className="relative h-full bg-[#050b14]/90 backdrop-blur-3xl border border-white/10 rounded-3xl p-5 flex flex-col shadow-2xl ring-1 ring-white/5 group-hover/card:ring-cyan-400/40 transition-all duration-500 z-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/5 relative z-10">
        <h3 className="text-cyan-100 font-bold text-base flex items-center gap-3 tracking-wide font-mono uppercase group-hover/card:text-cyan-300 transition-colors duration-300 shadow-black drop-shadow-md">
          <div className="relative">
            <div className="w-1.5 h-5 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)] group-hover/card:h-7 group-hover/card:bg-cyan-300 transition-all duration-300 animate-pulse"></div>
            <div className="absolute -inset-1 bg-cyan-400/30 blur rounded-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>
          </div>
          {title}
        </h3>
        {action && (
          <div className="pointer-events-auto transform group-hover/card:scale-110 transition-transform duration-300">
            {action}
          </div>
        )}
      </div>
      <div className="flex-1 min-h-0 relative z-10">{children}</div>
    </div>
  </div>
);

// Custom Tooltip with Glass Effect
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#050b14]/95 border border-cyan-500/40 p-3 rounded-xl shadow-[0_0_40px_rgba(6,182,212,0.3)] text-slate-100 text-xs z-50 backdrop-blur-xl font-mono animate-in zoom-in-95 duration-100 ring-1 ring-cyan-500/20">
        <p className="font-bold mb-3 border-b border-white/10 pb-2 text-cyan-300 flex items-center gap-2 uppercase tracking-wider">
          <Activity size={12} className="animate-spin-slow" /> {label}
        </p>
        {payload.map((entry, index) => (
          <div
            key={index}
            className="flex justify-between gap-8 mb-2 last:mb-0 items-center"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor] animate-pulse"
                style={{ backgroundColor: entry.color, color: entry.color }}
              ></div>
              <span style={{ color: '#94a3b8' }}>{entry.name}:</span>
            </div>
            <span className="font-bold text-white font-mono text-sm tracking-widest">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Animated Modal
const InteractionModal = ({
  isOpen,
  onClose,
  title,
  content,
  type = 'info',
}) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200"
      onClick={onClose}
    >
      {/* Modal Container with Neon Glow */}
      <div
        className="relative w-full max-w-lg group"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-600 rounded-2xl blur opacity-40 group-hover:opacity-70 transition duration-1000 animate-tilt"></div>
        <div className="relative bg-[#050b14] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#0a0f1c]/90 p-5 border-b border-white/5 backdrop-blur-xl">
            <h3 className="text-lg font-bold text-white flex items-center gap-3 tracking-wide">
              {type === 'ai' && (
                <div className="p-2 bg-purple-500/10 rounded-lg border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                  <Sparkles
                    className="text-purple-400 animate-spin-slow"
                    size={20}
                  />
                </div>
              )}
              {type === 'info' && (
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                  <Info className="text-cyan-400" size={20} />
                </div>
              )}
              {title}
            </h3>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-all duration-300 p-2 hover:bg-white/10 rounded-full hover:rotate-90 active:scale-90"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content Area */}
          <div className="p-6 text-slate-300 text-sm leading-relaxed overflow-y-auto custom-scrollbar font-sans">
            {content}
          </div>

          {/* Footer */}
          <div className="bg-[#0a0f1c]/90 p-4 border-t border-white/5 flex justify-end backdrop-blur-xl">
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg text-sm transition-all duration-300 hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] active:scale-95 font-medium tracking-wide"
            >
              确认 SYSTEM_OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
export default function SmartElderlyCareDashboard() {
  // --- States ---
  const [currentTime, setCurrentTime] = useState(new Date());
  const [ecgData, setEcgData] = useState(generateECGData());
  const [respirationData, setRespirationData] = useState(
    generateECGData(50, 20)
  );
  const [heartRateSim, setHeartRateSim] = useState(75);

  const [selectedElderly, setSelectedElderly] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    content: null,
    type: 'info',
  });

  const [aiAnalysis, setAiAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [reportContent, setReportContent] = useState('');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // -- Notification & Announcement States --
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAnnouncements, setShowAnnouncements] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // -- Room Map States --
  const [rooms, setRooms] = useState(INITIAL_ROOM_DATA);
  const [mapMode, setMapMode] = useState('day');

  // Refs for click outside
  const notificationRef = useRef(null);
  const announcementRef = useRef(null);

  // -- Handlers --
  const toggleDevice = (roomId, deviceName) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) => {
        if (room.id !== roomId) return room;
        return {
          ...room,
          devices: room.devices.map((dev) => {
            if (dev.name !== deviceName) return dev;
            return { ...dev, on: !dev.on };
          }),
        };
      })
    );
  };

  const toggleRoomPower = (roomId) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) => {
        if (room.id !== roomId) return room;
        const allOn = room.devices.some((d) => d.on);
        return {
          ...room,
          devices: room.devices.map((dev) => ({ ...dev, on: !allOn })),
        };
      })
    );
  };

  const callGeminiAPI = async (prompt) => {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        }
      );
      const data = await response.json();
      return (
        data.candidates?.[0]?.content?.parts?.[0]?.text || '数据链路无响应。'
      );
    } catch (error) {
      return '网络连接异常。';
    }
  };

  const handleAIAnalysis = async () => {
    if (!selectedElderly) return;
    setIsAnalyzing(true);
    setAiAnalysis('');
    const prompt = `分析目标 ID:${selectedElderly.id} (${selectedElderly.name})。实时数据: 心率${selectedElderly.detail.hr}bpm, 血压${selectedElderly.detail.bp}。请输出健康风险评估及干预建议。`;
    const result = await callGeminiAPI(prompt);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  const handleGenerateReport = async () => {
    setShowReportModal(true);
    if (reportContent) return;
    setIsGeneratingReport(true);
    const prompt = `生成“遵义智慧康养中心”运营简报。入住${coreStats[0].val}人，服务${coreStats[1].val}单。总结运营概览与异常分析。`;
    const result = await callGeminiAPI(prompt);
    setReportContent(result);
    setIsGeneratingReport(false);
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearNotifications = () => setNotifications([]);
  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const openModal = (title, content, type = 'info') => {
    setModalState({ isOpen: true, title, content, type });
  };

  // -- Effects --
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
      if (
        announcementRef.current &&
        !announcementRef.current.contains(event.target)
      ) {
        setShowAnnouncements(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // --- SUPER CHARGED ANIMATION LOOP (30ms interval for high fps feel) ---
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());

      // ECG Data Update (Fast & Smooth)
      setEcgData((prev) => {
        const nextTime = prev[prev.length - 1].time + 1;
        const newValue = {
          time: nextTime,
          value: 50 + Math.random() * 15 + Math.sin(nextTime * 0.5) * 5,
        }; // Smoother random data
        return [...prev.slice(1), newValue];
      });

      // Respiration Data Update (Offset wave)
      setRespirationData((prev) => {
        const nextTime = prev[prev.length - 1].time + 1;
        const newValue = {
          time: nextTime,
          value: 30 + Math.sin(nextTime * 0.2) * 15 + Math.random() * 5,
        };
        return [...prev.slice(1), newValue];
      });

      // Heart Rate Fluctuation
      setHeartRateSim((prev) => {
        const jitter = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        return Math.min(100, Math.max(60, prev + jitter));
      });
    }, 30); // ~33fps update rate for data, CSS handles 60fps+ animations
    return () => clearInterval(timer);
  }, []);

  const ActionButton = ({
    icon: Icon,
    label,
    colorClass = 'border-cyan-500/30 text-cyan-100 hover:bg-cyan-500/20',
    onClick,
  }) => (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-medium tracking-wider
        transition-all duration-300 active:scale-95 shadow-[0_0_15px_rgba(0,0,0,0.2)] 
        hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:border-opacity-100
        ${colorClass} group backdrop-blur-md
      `}
    >
      <Icon size={16} className="group-hover:animate-spin-slow" /> {label}
    </button>
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex flex-col h-screen bg-[#020408] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-white overflow-hidden min-w-[1024px] antialiased">
      {/* --- V-MAX Background (Stars + Aurora + Grid + Particles) --- */}
      <div className="absolute inset-0 z-0 bg-[#020408] overflow-hidden pointer-events-none">
        {/* Deep Radial Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_#0f172a_0%,_#020408_90%)] opacity-100"></div>

        {/* Moving Aurora 1 (Cyan) */}
        <div className="absolute top-[-40%] left-[-10%] w-[80%] h-[80%] bg-cyan-600/10 blur-[150px] rounded-full animate-spin-very-slow mix-blend-screen will-change-transform"></div>

        {/* Moving Aurora 2 (Purple) */}
        <div className="absolute bottom-[-30%] right-[-10%] w-[70%] h-[70%] bg-purple-700/10 blur-[150px] rounded-full animate-spin-slow delay-1000 mix-blend-screen will-change-transform"></div>

        {/* Moving Aurora 3 (Blue) */}
        <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] bg-blue-600/5 blur-[100px] rounded-full animate-pulse-slow mix-blend-screen will-change-opacity"></div>

        {/* Cyber Grid (Parallax feel) */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #06b6d4 1px, transparent 1px), linear-gradient(to bottom, #06b6d4 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage:
              'radial-gradient(circle at center, black 30%, transparent 80%)',
          }}
        ></div>

        {/* Floating Particles (CSS Only) */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 animate-pulse"></div>
      </div>

      {/* --- Header (Z-Index 100 fixed) --- */}
      <header className="h-16 px-6 relative z-[100] flex items-center justify-between border-b border-white/10 bg-[#0a0f1c]/70 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] shrink-0 transition-all duration-500">
        <div className="flex items-center gap-6 z-20">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => window.location.reload()}
          >
            <div className="p-2 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-xl shadow-[0_0_25px_rgba(6,182,212,0.5)] group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(6,182,212,0.8)] transition-all duration-500 border border-white/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/30 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Activity className="text-white w-6 h-6 animate-pulse-slow relative z-10" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-200 tracking-wide group-hover:text-cyan-300 transition-colors duration-300 font-sans drop-shadow-md">
                智护银龄大数据中心
              </h1>
              <p className="text-[10px] text-cyan-500/70 tracking-[0.3em] group-hover:text-cyan-400 transition-colors font-mono uppercase">
                System V-MAX 7.0
              </p>
            </div>
          </div>

          {/* System Announcement Button */}
          <div className="relative" ref={announcementRef}>
            <button
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs border transition-all duration-300 active:scale-95 ${
                showAnnouncements
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.5)]'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/30 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]'
              }`}
              onClick={() => setShowAnnouncements(!showAnnouncements)}
            >
              <Megaphone
                size={14}
                className={
                  showAnnouncements ? 'animate-bounce text-cyan-400' : ''
                }
              />
              <span className="hidden md:inline font-medium">系统公告</span>
            </button>

            {/* Announcement Dropdown */}
            {showAnnouncements && (
              <div className="absolute left-0 top-14 w-96 bg-[#0f172a]/95 backdrop-blur-3xl border border-cyan-500/30 rounded-2xl shadow-[0_0_60px_rgba(6,182,212,0.2)] z-[100] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 ring-1 ring-cyan-500/20">
                <div className="p-4 border-b border-white/10 bg-white/5 font-bold text-sm text-white flex items-center gap-2">
                  <Megaphone
                    size={16}
                    className="text-cyan-400 animate-pulse"
                  />{' '}
                  更新日志与维护通知
                </div>
                <div className="max-h-80 overflow-y-auto custom-scrollbar p-3 space-y-2">
                  {announcements.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors border border-white/5 hover:border-cyan-500/30 duration-300 group cursor-default"
                    >
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-xs font-bold text-cyan-300 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                          <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full shadow-[0_0_5px_#06b6d4]"></span>
                          {item.title}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono bg-black/30 px-1.5 py-0.5 rounded border border-white/5">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed pl-3.5 group-hover:text-slate-300 transition-colors">
                        {item.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center: Digital Clock with Holographic Effect */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10">
          <div className="flex items-center gap-3 relative">
            <div className="absolute inset-0 bg-cyan-500/30 blur-[30px] rounded-full opacity-40 animate-pulse"></div>
            <Clock
              size={20}
              className="text-cyan-400 animate-spin-slow drop-shadow-[0_0_15px_rgba(6,182,212,1)] relative z-10"
            />
            <h2 className="text-3xl font-mono font-bold text-white tracking-widest drop-shadow-[0_0_15px_rgba(255,255,255,0.6)] relative z-10">
              {currentTime.toLocaleTimeString([], { hour12: false })}
            </h2>
          </div>
          <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold tracking-[0.3em] mt-1 uppercase bg-black/30 px-4 py-0.5 rounded-full border border-white/10 backdrop-blur shadow-lg">
            <span>
              {currentTime.toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
              })}
            </span>
            <span className="text-cyan-500 font-black animate-pulse">///</span>
            <span>
              {currentTime.toLocaleDateString('zh-CN', { weekday: 'long' })}
            </span>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6 z-20">
          <div className="hidden xl:flex items-center gap-3">
            <ActionButton
              icon={Stethoscope}
              label="全员扫描"
              onClick={() =>
                openModal(
                  '系统通知',
                  '指令下发成功：全员体检任务已启动。',
                  'info'
                )
              }
            />
            <ActionButton
              icon={Mic}
              label="广播"
              colorClass="border-indigo-500/30 text-indigo-200 hover:bg-indigo-500/20 hover:border-indigo-400/50 hover:text-indigo-100 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]"
              onClick={() => openModal('广播', '通道开启...', 'info')}
            />
            <ActionButton
              icon={Sparkles}
              label="AI 简报"
              colorClass="border-purple-500/30 text-purple-200 hover:bg-purple-500/20 hover:border-purple-400/50 hover:text-purple-100 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]"
              onClick={handleGenerateReport}
            />
          </div>

          <div className="w-px h-8 bg-gradient-to-b from-transparent via-white/20 to-transparent hidden xl:block"></div>

          <div className="flex items-center gap-4">
            {/* Notification Icon */}
            <div className="relative" ref={notificationRef}>
              <div
                className={`relative cursor-pointer p-2.5 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 ${
                  showNotifications
                    ? 'bg-cyan-600 text-white shadow-[0_0_25px_rgba(8,145,178,0.8)] ring-2 ring-cyan-400/50'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 hover:border-white/30'
                }`}
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-[#0f172a] animate-ping"></span>
                )}
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-[#0f172a]"></span>
                )}
              </div>

              {/* Notification Dropdown Panel */}
              {showNotifications && (
                <div className="absolute right-0 top-14 w-80 bg-[#0f172a]/95 backdrop-blur-3xl border border-cyan-500/30 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.8)] z-[100] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 ring-1 ring-cyan-500/20">
                  <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Bell size={14} className="text-cyan-400" /> 通知中心
                      {unreadCount > 0 && (
                        <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full shadow-lg shadow-red-500/30">
                          {unreadCount}
                        </span>
                      )}
                    </h3>
                    <div className="flex gap-1">
                      <button
                        onClick={markAllRead}
                        className="p-1.5 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors duration-300"
                        title="全部已读"
                      >
                        <Check size={14} />
                      </button>
                      <button
                        onClick={clearNotifications}
                        className="p-1.5 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors duration-300"
                        title="清空"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="max-h-80 overflow-y-auto custom-scrollbar">
                    {notifications.length === 0 ? (
                      <div className="p-12 text-center text-slate-500 text-xs flex flex-col items-center">
                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-3">
                          <MessageSquare size={24} className="opacity-30" />
                        </div>
                        暂无新通知
                      </div>
                    ) : (
                      notifications.map((note) => (
                        <div
                          key={note.id}
                          onClick={() => markAsRead(note.id)}
                          className={`p-3.5 border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors duration-300 group ${
                            !note.read
                              ? 'bg-cyan-500/5 border-l-2 border-l-cyan-500'
                              : 'border-l-2 border-l-transparent'
                          }`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-xs font-bold ${
                                  !note.read
                                    ? 'text-cyan-200'
                                    : 'text-slate-400'
                                }`}
                              >
                                {note.title}
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-600">
                              {note.time}
                            </span>
                          </div>
                          <p
                            className={`text-[11px] pl-0.5 line-clamp-2 group-hover:text-slate-300 transition-colors ${
                              !note.read ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {note.desc}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-3 bg-white/5 border-t border-white/10 text-center hover:bg-white/10 transition-colors cursor-pointer">
                    <span className="text-[10px] text-slate-400 hover:text-cyan-400 flex items-center justify-center gap-1">
                      查看全部 <ChevronRight size={10} />
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-900 to-slate-800 flex items-center justify-center text-xs font-bold text-white border border-white/20 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95 relative group">
              AD
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#0f172a] rounded-full shadow-[0_0_10px_#22c55e] animate-pulse"></span>
            </div>
          </div>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="flex-1 p-6 grid grid-cols-12 gap-6 relative z-10 min-h-0 overflow-hidden">
        {/* --- Left Column: Data Telemetry --- */}
        <div className="col-span-3 flex flex-col gap-6 h-full min-h-0">
          {/* Age & Stats */}
          <DashboardCard
            title="长者群体画像"
            className="flex-1 min-h-0"
            delay={100}
          >
            <div className="flex h-full">
              <div className="w-1/2 h-full relative group">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={ageDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      dataKey="value"
                      paddingAngle={4}
                      onClick={(data) =>
                        openModal(
                          `群体详情: ${data.name}`,
                          `占比 ${data.percent}`,
                          'info'
                        )
                      }
                      cursor="pointer"
                    >
                      {ageDistributionData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={AGE_COLORS[index % AGE_COLORS.length]}
                          strokeWidth={0}
                          className="hover:opacity-80 transition-all duration-500 hover:scale-105 origin-center style={{filter: 'drop-shadow(0px 0px 8px rgba(0,0,0,0.8))'}}"
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                  <span className="text-3xl font-black text-white group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                    {coreStats[0].val}
                  </span>
                  <span className="text-[9px] text-slate-500 tracking-[0.2em] mt-1">
                    TOTAL
                  </span>
                </div>
              </div>
              <div className="w-1/2 flex flex-col justify-center gap-3 pr-2">
                {ageDistributionData.map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center text-xs group/item cursor-default p-1.5 rounded-lg hover:bg-white/5 transition-colors duration-300 border border-transparent hover:border-white/5"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full group-hover/item:scale-150 transition-transform duration-300 shadow-[0_0_8px_currentColor]"
                        style={{
                          backgroundColor: AGE_COLORS[i],
                          color: AGE_COLORS[i],
                        }}
                      ></div>
                      <span className="text-slate-400 scale-95 origin-left group-hover/item:text-white transition-colors">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-mono text-slate-200 group-hover/item:text-cyan-300 font-bold">
                      {item.percent}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </DashboardCard>

          {/* Health Radar */}
          <DashboardCard
            title="群体健康评估"
            className="flex-1 min-h-0"
            delay={200}
          >
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart
                cx="50%"
                cy="50%"
                outerRadius="65%"
                data={healthRadarData}
              >
                <PolarGrid stroke="#334155" strokeOpacity={0.5} />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 150]}
                  tick={false}
                  axisLine={false}
                />
                <Radar
                  name="当前水平"
                  dataKey="A"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="#3b82f6"
                  fillOpacity={0.4}
                  className="hover:fill-opacity-60 transition-all duration-300 filter drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]"
                />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </DashboardCard>

          {/* Service Mixed Chart */}
          <DashboardCard
            title="服务响应效能"
            className="flex-1 min-h-0"
            delay={300}
          >
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={serviceOrderData}
                margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                barSize={8}
              >
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.2} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#64748b', fontSize: 9 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: '#64748b', fontSize: 9 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: '#64748b', fontSize: 9 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  yAxisId="left"
                  dataKey="完成"
                  name="工单量"
                  fill="url(#barGradient)"
                  radius={[4, 4, 0, 0]}
                  className="hover:brightness-150 transition-[filter] duration-300 cursor-pointer"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="响应"
                  name="响应(min)"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#10b981', strokeWidth: 0 }}
                  activeDot={{
                    r: 6,
                    stroke: '#fff',
                    strokeWidth: 2,
                    fill: '#10b981',
                    filter: 'drop-shadow(0 0 8px #10b981)',
                  }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </DashboardCard>
        </div>

        {/* --- Middle Column: Family Room Map (Vertical Scroll) --- */}
        <div className="col-span-6 flex flex-col gap-6 h-full min-h-0">
          {/* KPI Cards Row */}
          <div className="grid grid-cols-4 gap-4 h-24 shrink-0">
            {coreStats.map((stat, i) => (
              <div
                key={i}
                className={`bg-[#0a0f1c]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-500 shadow-lg group hover:shadow-[0_0_40px_rgba(6,182,212,0.2)] hover:-translate-y-1 ${stat.hoverBorder} hover:bg-[#131c2e]`}
                onClick={() =>
                  openModal(stat.label, '数据详情加载中...', 'info')
                }
                style={{
                  animationDuration: '0.5s',
                  animationFillMode: 'both',
                  animationDelay: `${i * 100}ms`,
                  animationName: 'slideUpFade',
                }}
              >
                <div className="flex justify-between items-start">
                  <p className="text-slate-400 text-xs font-medium group-hover:text-white transition-colors">
                    {stat.label}
                  </p>
                  <div className={`${stat.glow} rounded-full`}>
                    <stat.icon
                      size={18}
                      className={`${stat.color} group-hover:scale-125 transition-transform duration-500 drop-shadow-[0_0_5px_currentColor]`}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-white tracking-tight drop-shadow-md">
                      {stat.val}
                    </span>
                    <span className="text-[10px] text-slate-500 group-hover:text-slate-300">
                      {stat.unit}
                    </span>
                  </div>
                  <div
                    className={`flex items-center gap-1 text-[10px] font-mono mt-1 ${
                      stat.up ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {stat.up ? (
                      <TrendingUp size={10} />
                    ) : (
                      <TrendingDown size={10} />
                    )}
                    {stat.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Interactive Map */}
          <div className="flex-1 relative bg-[#0a0f1c]/80 rounded-3xl border border-white/10 shadow-2xl group flex flex-col overflow-hidden animate-in zoom-in-95 duration-500 delay-200 ring-1 ring-black/20">
            <div className="flex justify-between items-center p-4 border-b border-white/5 bg-white/5 z-10 shrink-0">
              <h3 className="text-slate-100 font-bold text-sm flex items-center gap-2 tracking-wide">
                <Scan size={18} className="text-cyan-400 animate-pulse-slow" />{' '}
                家庭全屋数字孪生
              </h3>
              <div className="flex items-center gap-4 text-[10px] text-slate-400 font-mono">
                <button
                  onClick={() =>
                    setMapMode(mapMode === 'day' ? 'night' : 'day')
                  }
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all duration-300 ${
                    mapMode === 'day'
                      ? 'bg-slate-700 text-white border-slate-600 hover:bg-slate-600 shadow-lg'
                      : 'bg-blue-900/30 text-blue-300 border-blue-800 hover:bg-blue-900/50 shadow-[0_0_15px_rgba(30,58,138,0.5)]'
                  }`}
                >
                  {mapMode === 'day' ? (
                    <Sun size={12} className="text-yellow-400" />
                  ) : (
                    <Moon size={12} className="text-blue-400" />
                  )}
                  {mapMode === 'day' ? '日间' : '夜间'}
                </button>
                <div className="w-px h-4 bg-white/10"></div>
                <div className="flex gap-3">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_5px_#22c55e]"></span>{' '}
                    正常
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>{' '}
                    告警
                  </span>
                </div>
              </div>
            </div>

            {/* Scrollable Map Container */}
            <div
              className={`flex-1 overflow-y-auto custom-scrollbar relative p-5 space-y-4 transition-colors duration-1000 ${
                mapMode === 'night' ? 'bg-[#020408]/95' : 'bg-[#0a0f1c]/90'
              }`}
            >
              {rooms.map((room, idx) => (
                <div
                  key={room.id}
                  className={`
                        relative p-5 rounded-2xl border transition-all duration-500 group/room overflow-hidden hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:-translate-y-1
                        ${
                          room.status === 'danger'
                            ? 'border-red-500/50 bg-red-950/20 shadow-[0_0_30px_rgba(239,68,68,0.3)]'
                            : room.status === 'warning'
                            ? 'border-orange-500/40 bg-orange-950/20'
                            : mapMode === 'night'
                            ? 'border-white/5 bg-[#0f172a]/60 hover:bg-[#131c2e]/80 hover:border-cyan-500/30'
                            : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-cyan-500/40'
                        }
                      `}
                  onClick={() =>
                    openModal(
                      room.name,
                      `温度: ${room.env.temp}°C\n湿度: ${room.env.humidity}%\n光照: ${room.env.lux} Lux\n当前状态: ${room.activity}`,
                      'info'
                    )
                  }
                >
                  {/* Room Ambient Effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r opacity-0 group-hover/room:opacity-30 pointer-events-none transition-opacity duration-700
                          ${
                            room.color === 'red'
                              ? 'from-red-500/20'
                              : room.color === 'blue'
                              ? 'from-blue-500/20'
                              : room.color === 'green'
                              ? 'from-green-500/20'
                              : 'from-slate-500/20'
                          }
                          to-transparent
                       `}
                  ></div>

                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-2.5 rounded-xl border border-white/10 shadow-inner group-hover/room:scale-110 transition-transform duration-300 ${
                          room.status === 'danger'
                            ? 'bg-red-500/20 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                            : room.status === 'warning'
                            ? 'bg-orange-500/20 text-orange-400'
                            : 'bg-cyan-500/10 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                        }`}
                      >
                        <room.icon
                          size={22}
                          className={
                            room.status === 'danger' ? 'animate-pulse' : ''
                          }
                        />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-100 group-hover/room:text-white transition-colors">
                          {room.name}
                        </h4>
                        <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono mt-1">
                          <span className="flex items-center gap-1 bg-black/30 px-1.5 py-0.5 rounded border border-white/5">
                            <Thermometer size={10} /> {room.env.temp}°
                          </span>
                          <span className="flex items-center gap-1 bg-black/30 px-1.5 py-0.5 rounded border border-white/5">
                            <Droplets size={10} /> {room.env.humidity}%
                          </span>
                          <span className="flex items-center gap-1 bg-black/30 px-1.5 py-0.5 rounded border border-white/5">
                            <Sun size={10} /> {room.env.lux}Lx
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* Power Toggle for Room */}
                    <div className="flex items-center gap-3">
                      {room.status === 'danger' && (
                        <div className="px-2.5 py-0.5 bg-red-600 text-white text-[10px] font-bold rounded-full animate-pulse flex items-center gap-1 shadow-lg shadow-red-600/40 border border-red-400">
                          <AlertTriangle size={10} /> ALERT
                        </div>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRoomPower(room.id);
                        }}
                        className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-cyan-600 hover:border-cyan-500 text-slate-400 hover:text-white transition-all hover:shadow-[0_0_15px_#06b6d4] active:scale-90"
                        title="一键开关"
                      >
                        <Power size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 relative z-10">
                    {room.devices.map((dev, i) => (
                      <div
                        key={i}
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent opening room modal
                          toggleDevice(room.id, dev.name);
                        }}
                        className={`
                                px-3 py-2 rounded-lg border text-[10px] flex flex-col items-center gap-1.5 transition-all duration-300 text-center cursor-pointer
                                hover:scale-105 hover:shadow-lg active:scale-95 select-none relative overflow-hidden group/dev
                                ${
                                  dev.warning
                                    ? 'bg-red-500/10 border-red-500/30 text-red-300 hover:bg-red-500/20'
                                    : dev.on
                                    ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-200 hover:bg-cyan-500/30 hover:border-cyan-400 hover:text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                                    : 'bg-slate-900/40 border-white/10 text-slate-500 hover:text-slate-300 hover:border-white/20 hover:bg-white/5'
                                }
                             `}
                      >
                        {/* Ripple effect container */}
                        {dev.on && (
                          <div className="absolute inset-0 bg-cyan-400/10 animate-pulse"></div>
                        )}

                        <div className="relative z-10">
                          <dev.icon
                            size={16}
                            className={`transition-transform duration-300 ${
                              dev.name.includes('净化') ||
                              dev.name.includes('排气')
                                ? dev.on
                                  ? 'animate-spin'
                                  : ''
                                : dev.warning
                                ? 'animate-bounce'
                                : 'group-hover/dev:scale-110'
                            }`}
                          />
                          {dev.on && (
                            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-green-400 rounded-full shadow-[0_0_6px_#4ade80]"></span>
                          )}
                        </div>
                        <span className="scale-90 truncate w-full relative z-10 font-medium">
                          {dev.on ? dev.status || '运行中' : '已关'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex justify-center text-slate-600 text-xs pt-4 pb-2 opacity-50 animate-bounce">
                <ChevronRight className="rotate-90" size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* --- Right Column --- */}
        <div className="col-span-3 flex flex-col gap-6 h-full min-h-0">
          {/* Focus List */}
          <DashboardCard
            title="重点关注名单"
            className="flex-1 min-h-0"
            delay={500}
          >
            <div className="flex flex-col gap-2.5 h-full overflow-y-auto pr-1 custom-scrollbar">
              {healthAbnormalData.map((item, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedElderly(item)}
                  className="group p-3 rounded-lg bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 cursor-pointer hover:shadow-lg hover:bg-slate-800 hover:translate-x-1.5"
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded font-bold shadow-sm ${
                          item.risk === '高'
                            ? 'bg-red-500 text-white'
                            : item.risk === '中'
                            ? 'bg-orange-500 text-white'
                            : 'bg-blue-500 text-white'
                        }`}
                      >
                        {item.risk}危
                      </span>
                      <span className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono group-hover:text-cyan-300 transition-colors">
                      {item.lastCheck}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-mono flex items-center gap-1">
                      <Home size={10} /> {item.room}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono font-bold ${
                          item.value > 90 ? 'text-red-400' : 'text-orange-400'
                        }`}
                      >
                        {item.type} {item.value}
                      </span>
                      <MoveRight
                        size={12}
                        className="text-slate-600 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 duration-300"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>

          {/* Real-time Charts */}
          <DashboardCard
            title="实时多维体征"
            className="flex-1 min-h-0"
            onClick={() =>
              openModal(
                '体征详情',
                '数据来源: 智能手环 T-200。\n信号强度: 强。\n数据延迟: <50ms',
                'info'
              )
            }
            delay={600}
          >
            <div className="relative h-full flex flex-col">
              <div className="flex justify-between items-end mb-2 px-1">
                <div>
                  <p className="text-[10px] text-slate-400 font-medium group-hover:text-blue-300 transition-colors uppercase tracking-wider">
                    心率 BPM
                  </p>
                  <p className="text-3xl font-bold text-white font-mono tracking-tighter drop-shadow-md">
                    {heartRateSim}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-medium group-hover:text-emerald-300 transition-colors uppercase tracking-wider">
                    呼吸 Rate
                  </p>
                  <p className="text-xl font-bold text-emerald-400 font-mono drop-shadow-md">
                    18
                  </p>
                </div>
              </div>
              <div className="flex-1 bg-slate-900/40 border border-white/10 rounded-lg relative overflow-hidden group-hover:border-white/20 transition-colors shadow-inner">
                <div className="absolute inset-0 bg-[linear-gradient(transparent_19px,#1e293b_20px),linear-gradient(90deg,transparent_19px,#1e293b_20px)] bg-[size:10px_10px] opacity-20"></div>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={ecgData}>
                    <defs>
                      <linearGradient
                        id="lineGradient"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop
                          offset="0%"
                          stopColor="#ef4444"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="100%"
                          stopColor="#ef4444"
                          stopOpacity={1}
                        />
                      </linearGradient>
                    </defs>
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="url(#lineGradient)"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 opacity-50 pointer-events-none group-hover:opacity-80 transition-opacity duration-500">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={respirationData}>
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#10b981"
                        strokeWidth={2}
                        dot={false}
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </DashboardCard>

          {/* Occupancy Stats */}
          <DashboardCard
            title="楼栋资源占用"
            className="flex-1 min-h-0"
            delay={700}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={occupancyData}
                margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
                barSize={10}
              >
                <CartesianGrid
                  horizontal={false}
                  stroke="#334155"
                  strokeDasharray="3 3"
                />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={70}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: 'transparent' }}
                />
                <Bar
                  dataKey="full"
                  fill="#1e293b"
                  radius={[0, 4, 4, 0]}
                  stackId="a"
                />
                <Bar
                  dataKey="rate"
                  fill="#06b6d4"
                  radius={[0, 4, 4, 0]}
                  stackId="a"
                  className="hover:fill-blue-400 transition-colors duration-300"
                  style={{ transform: 'translateY(-100%)' }}
                >
                  {occupancyData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.rate > 80
                          ? '#10b981'
                          : entry.rate > 60
                          ? '#3b82f6'
                          : '#6366f1'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </DashboardCard>
        </div>
      </main>

      {/* --- Footer Logs --- */}
      <div className="h-8 bg-[#0f172a] border-t border-white/5 flex items-center px-4 text-[10px] font-mono text-slate-500 shrink-0 overflow-hidden relative z-20 group cursor-default hover:bg-[#131c2e] transition-colors shadow-[0_-5px_15px_rgba(0,0,0,0.3)]">
        <Terminal
          size={12}
          className="mr-2 text-blue-500 group-hover:animate-pulse"
        />
        <div className="flex-1 overflow-hidden">
          <div className="animate-marquee-left whitespace-nowrap flex gap-8 group-hover:[animation-play-state:paused]">
            {systemLogs.map((log, i) => (
              <span
                key={i}
                className="hover:text-blue-300 transition-colors cursor-text"
              >
                {log}
              </span>
            ))}
            {systemLogs.map((log, i) => (
              <span
                key={`dup-${i}`}
                className="hover:text-blue-300 transition-colors cursor-text"
              >
                {log}
              </span>
            ))}
          </div>
        </div>
        <div className="pl-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_#22c55e]"></span>{' '}
          SERVER ONLINE
        </div>
      </div>

      {/* --- Modals --- */}
      <InteractionModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ ...modalState, isOpen: false })}
        title={modalState.title}
        content={modalState.content}
        type={modalState.type}
      />

      {showReportModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4 animate-in fade-in zoom-in-95">
          <div className="w-full max-w-4xl h-[80vh] bg-[#0f172a] border border-slate-700 rounded-2xl flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 duration-500 ring-1 ring-white/10">
            <div className="flex items-center justify-between p-6 border-b border-slate-700 bg-slate-800/50">
              <div className="flex items-center gap-3">
                <Sparkles
                  size={24}
                  className="text-purple-400 animate-spin-slow"
                />
                <h2 className="text-xl font-bold text-white tracking-wide">
                  AI 智能运营日报
                </h2>
              </div>
              <button
                onClick={() => setShowReportModal(false)}
                className="text-slate-400 hover:text-white transition-colors p-1 rounded-full hover:bg-slate-800"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 p-8 overflow-y-auto font-sans text-sm leading-relaxed text-slate-300">
              {isGeneratingReport ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-slate-500">
                  <Loader2 size={32} className="animate-spin text-purple-500" />
                  <p className="animate-pulse">
                    正在通过神经网络分析全院 24h 数据...
                  </p>
                </div>
              ) : (
                <div className="whitespace-pre-line bg-slate-800/30 p-6 rounded-xl border border-slate-700/50 animate-in fade-in duration-700 font-mono text-xs leading-loose shadow-inner">
                  {reportContent || '数据获取失败，请重试。'}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedElderly && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4 animate-in fade-in zoom-in-95">
          <div className="w-full max-w-3xl bg-[#0f172a] border border-slate-700 rounded-2xl flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom-12 duration-500 ring-1 ring-white/10">
            <div className="flex justify-between items-start p-6 border-b border-slate-700 bg-slate-800/50">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center text-3xl border-4 border-slate-600 shadow-xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent group-hover:rotate-180 transition-transform duration-700"></div>
                  👴
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    {selectedElderly.name}
                  </h2>
                  <p className="text-slate-400 text-xs mt-1.5 font-mono flex items-center gap-2">
                    <Home size={12} /> {selectedElderly.room}室{' '}
                    <span className="text-slate-600">|</span>{' '}
                    {selectedElderly.detail.age}岁
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedElderly(null)}
                className="text-slate-400 hover:text-white hover:rotate-90 transition-transform duration-300 p-1 rounded-full hover:bg-slate-800"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-8 flex-1 overflow-y-auto">
              <div className="grid grid-cols-3 gap-5 mb-8">
                {/* Vitals */}
                {[
                  {
                    label: '心率',
                    val: selectedElderly.detail.hr,
                    unit: 'BPM',
                    color: 'text-red-500',
                  },
                  {
                    label: '血压',
                    val: selectedElderly.detail.bp,
                    unit: 'mmHg',
                    color: 'text-yellow-500',
                  },
                ].map((v, i) => (
                  <div
                    key={i}
                    className="bg-slate-800/30 border border-slate-700 p-4 rounded-2xl text-center hover:scale-105 transition-transform duration-300 cursor-default hover:bg-slate-800/50 shadow-sm"
                  >
                    <p className="text-[10px] text-slate-400 mb-2 uppercase tracking-widest">
                      {v.label}
                    </p>
                    <p className={`text-2xl font-bold ${v.color} font-mono`}>
                      {v.val}
                    </p>
                  </div>
                ))}
                <div
                  className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-500/30 p-4 rounded-2xl flex flex-col justify-center items-center cursor-pointer hover:border-blue-400/60 hover:shadow-lg hover:shadow-blue-500/10 transition-all group"
                  onClick={handleAIAnalysis}
                >
                  <Cpu
                    size={24}
                    className="text-blue-400 mb-2 group-hover:animate-spin-slow"
                  />
                  <span className="text-xs text-blue-200 font-medium group-hover:text-white">
                    生成 AI 报告
                  </span>
                </div>
              </div>
              <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-6 min-h-[120px] font-mono text-xs text-slate-300 animate-in fade-in shadow-inner relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0"></div>
                {aiAnalysis || (
                  <div className="flex flex-col items-center justify-center h-20 gap-2 text-slate-600">
                    <Activity size={20} className="opacity-20" />
                    点击上方按钮获取详细健康报告...
                  </div>
                )}
              </div>
            </div>
            <div className="p-6 bg-slate-800/30 border-t border-slate-700 flex justify-end gap-3">
              <button className="px-5 py-2.5 border border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg text-sm transition-all hover:shadow-md">
                查看完整档案
              </button>
              <button className="px-5 py-2.5 bg-red-600 text-white hover:bg-red-500 rounded-lg text-sm flex items-center gap-2 transition-all shadow-lg shadow-red-900/20 hover:shadow-red-600/30 hover:-translate-y-0.5">
                <PhoneCall size={16} /> 紧急呼叫家属
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }
        @keyframes marquee-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee-left { animation: marquee-left 40s linear infinite; }
        @keyframes pulse-slow { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 6s linear infinite; }
        @keyframes spin-very-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-very-slow { animation: spin-very-slow 60s linear infinite; }
        @keyframes fadeInUp { from { opacity: 0; transform: translate3d(0, 20px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }
        @keyframes slideUpFade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
