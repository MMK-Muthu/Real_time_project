import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { hydrateBookmarks } from './app/slices/bookmarksSlice';
import { MainLayout } from './components/layout/MainLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Questions } from './pages/Questions';
import { QuestionDetail } from './pages/QuestionDetail';
import { MockInterview } from './pages/MockInterview';
import { Chatbot } from './pages/Chatbot';
import { ResumeAnalyzer } from './pages/ResumeAnalyzer';
import { Companies } from './pages/Companies';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { AdminHome } from './pages/admin/AdminHome';
import { AdminQuestionsPage } from './pages/admin/AdminQuestionsPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';

const BOOKMARKS_KEY = 'prepai-bookmarks';

function BookmarkPersistence() {
  const ids = useAppSelector((s) => s.bookmarks.ids);
  const dispatch = useAppDispatch();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed) && parsed.every((x) => typeof x === 'string')) {
          dispatch(hydrateBookmarks(parsed));
        }
      }
    } catch {
      localStorage.removeItem(BOOKMARKS_KEY);
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(ids));
  }, [ids]);

  return null;
}

function AppRoutes() {
  return (
    <>
      <BookmarkPersistence />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/app" element={<MainLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="questions" element={<Questions />} />
          <Route path="questions/:id" element={<QuestionDetail />} />
          <Route path="mock-interview" element={<MockInterview />} />
          <Route path="chat" element={<Chatbot />} />
          <Route path="resume" element={<ResumeAnalyzer />} />
          <Route path="companies" element={<Companies />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="questions" element={<AdminQuestionsPage />} />
          <Route path="users" element={<AdminUsersPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </Provider>
  );
}
