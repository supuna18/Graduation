import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import ParcelScreen from './components/ParcelScreen';
import LockScreen from './components/LockScreen';
import HomeScreen from './components/HomeScreen';
import AppModal from './components/AppModal';
import MilestonesApp from './components/apps/MilestonesApp';
import AnalyticsApp from './components/apps/AnalyticsApp';
import MemoriesApp from './components/apps/MemoriesApp';
import LetterApp from './components/apps/LetterApp';
import TrashApp from './components/apps/TrashApp';
import GiftApp from './components/apps/GiftApp';
import { 
  Calendar,
  BarChart3,
  Image,
  FileText,
  Trash2,
  Gift
} from 'lucide-react';

function App() {
  const [showParcel, setShowParcel] = useState(true);
  const [isLocked, setIsLocked] = useState(true);
  const [openApp, setOpenApp] = useState<string | null>(null);
  const [trashCount, setTrashCount] = useState(5);

  const handleUnbox = () => {
    setShowParcel(false);
  };

  const handleUnlock = () => {
    setIsLocked(false);
  };

  const handleLock = () => {
    setIsLocked(true);
    setOpenApp(null);
  };

  const handleOpenApp = (appId: string) => {
    setOpenApp(appId);
  };

  const handleCloseApp = () => {
    setOpenApp(null);
  };

  const handleTrashEmpty = () => {
    setTrashCount(0);
  };

  const appConfig: Record<string, { title: string; icon: JSX.Element; component: JSX.Element }> = {
    milestones: {
      title: 'Milestones.app',
      icon: <Calendar size={20} />,
      component: <MilestonesApp />
    },
    analytics: {
      title: 'Grad_Analytics.exe',
      icon: <BarChart3 size={20} />,
      component: <AnalyticsApp />
    },
    memories: {
      title: 'Memories.gallery',
      icon: <Image size={20} />,
      component: <MemoriesApp />
    },
    letter: {
      title: 'For_Rashmi.txt',
      icon: <FileText size={20} />,
      component: <LetterApp />
    },
    trash: {
      title: 'Exam_Stress (Recycle Bin)',
      icon: <Trash2 size={20} />,
      component: <TrashApp onEmpty={handleTrashEmpty} />
    },
    gift: {
      title: 'Grad_Gift.apk',
      icon: <Gift size={20} />,
      component: <GiftApp />
    },
  };

  const currentApp = openApp ? appConfig[openApp] : null;

  return (
    <div className="relative w-full h-screen overflow-hidden no-select"
      style={{
        width: '100vw',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    >
      {/* Parcel Unboxing Intro Screen */}
      {showParcel && <ParcelScreen onUnbox={handleUnbox} />}

      <AnimatePresence mode="wait">
        {!showParcel && (
          isLocked ? (
            <LockScreen key="lock" onUnlock={handleUnlock} />
          ) : (
            <HomeScreen key="home" onLock={handleLock} onOpenApp={handleOpenApp} trashCount={trashCount} />
          )
        )}
      </AnimatePresence>

      {currentApp && (
        <AppModal
          isOpen={!!openApp}
          onClose={handleCloseApp}
          title={currentApp.title}
          icon={currentApp.icon}
        >
          {currentApp.component}
        </AppModal>
      )}
    </div>
  );
}

export default App;
