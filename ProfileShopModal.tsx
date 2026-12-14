import { useState, useEffect } from 'react';
import { Check, CheckCircle2, Lock, Store, UserRound, Pencil } from 'lucide-react';
import {
  getProfile, saveProfile, buyAvatar, buyBackground, equipAvatar, equipBackground,
  AVATARS, BACKGROUNDS, bgClass, type Profile,
} from '../utils/profile';
import { getPoints } from '../utils/points';
import Modal from './Modal';

type Section = 'profile' | 'avatars' | 'backgrounds';

interface Props {
  open: boolean;
  onClose: () => void;
}

function avatarEmoji(id: string): string {
  const map: Record<string, string> = {
    sprout: '🌱', star: '⭐', rocket: '🚀', cat: '🐱',
    bird: '🐦', ghost: '👻', bot: '🤖', crown: '👑',
  };
  return map[id] ?? '🌱';
}

export default function ProfileShopModal({ open, onClose }: Props) {
  const [section, setSection] = useState<Section>('profile');
  const [profile, setProfile] = useState<Profile>(getProfile());
  const [points, setPoints] = useState(getPoints().balance);
  const [nameDraft, setNameDraft] = useState(profile.name);

  useEffect(() => {
    if (!open) return;
    setProfile(getProfile());
    setPoints(getPoints().balance);
    setNameDraft(getProfile().name);
  }, [open, points === getPoints().balance]);

  useEffect(() => {
    const refresh = () => setPoints(getPoints().balance);
    window.addEventListener('ht10-points-changed', refresh);
    return () => window.removeEventListener('ht10-points-changed', refresh);
  }, []);

  const commitName = () => {
    const name = nameDraft.trim();
    if (!name) return;
    const p = { ...getProfile(), name };
    saveProfile(p);
    setProfile(p);
  };

  const doBuyAvatar = (id: string) => {
    if (buyAvatar(id)) {
      setProfile(getProfile());
    }
  };

  const doBuyBg = (id: string) => {
    if (buyBackground(id)) {
      setProfile(getProfile());
    }
  };

  return (
    <Modal open={open} title="Hồ sơ của tôi" onClose={onClose}>
      {/* Hero card preview */}
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${bgClass(profile.bg)} text-white p-5 mb-4`}>
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-3.5">
          <span className="grid place-items-center w-14 h-14 rounded-2xl bg-white/20 text-3xl shadow-inner">
            {avatarEmoji(profile.avatar)}
          </span>
          <div className="min-w-0">
            <div className="font-bold text-lg leading-tight truncate">{profile.name}</div>
            <div className="text-xs text-white/80 mt-0.5">Học sinh lớp 10 · {points} điểm</div>
          </div>
        </div>
      </div>

      {/* Section tabs */}
      <div className="flex gap-2 mb-4">
        {([
          ['profile', 'Hồ sơ', <UserRound key="p" size={14} />],
          ['avatars', 'Avatar', <Store key="a" size={14} />],
          ['backgrounds', 'Nền profile', <Store key="b" size={14} />],
        ] as [Section, string, React.ReactNode][]).map(([key, label, icon]) => (
          <button
            key={key}
            onClick={() => setSection(key)}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition ${
              section === key ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {icon} {label}
          </button>
        ))}
      </div>

      {/* Section: profile name */}
      {section === 'profile' && (
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">Tên hiển thị</label>
          <div className="flex gap-2">
            <input
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && commitName()}
              placeholder="VD: Minh Anh"
              className="input-field"
              maxLength={30}
            />
            <button onClick={commitName} className="btn-primary shrink-0" disabled={!nameDraft.trim()}>
              <Pencil size={16} /> Lưu
            </button>
          </div>
          <p className="text-xs text-slate-500">
            Tên và avatar sẽ hiện ở trang chủ. Đổi avatar và nền ở 2 tab bên cạnh — dùng điểm thưởng kiếm được từ nhiệm vụ để mua đồ mới!
          </p>
        </div>
      )}

      {/* Section: avatars */}
      {section === 'avatars' && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
          {AVATARS.map((a) => {
            const owned = profile.unlockedAvatars.includes(a.id);
            const equipped = profile.avatar === a.id;
            return (
              <button
                key={a.id}
                onClick={() => (owned ? equipAvatar(a.id) : doBuyAvatar(a.id))}
                className={`relative rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 transition ${
                  equipped
                    ? 'border-indigo-500 bg-indigo-50'
                    : owned
                      ? 'border-slate-200 bg-white hover:border-indigo-300'
                      : 'border-slate-200 bg-slate-50 hover:border-amber-300'
                }`}
              >
                <span className={`text-3xl ${owned ? '' : 'opacity-50 grayscale'}`}>{avatarEmoji(a.id)}</span>
                <span className="text-[11px] font-medium text-slate-700 leading-tight text-center">{a.label}</span>
                {equipped ? (
                  <span className="chip bg-indigo-100 text-indigo-700 text-[10px]"><Check size={10} /> Đang dùng</span>
                ) : owned ? (
                  <span className="chip bg-slate-100 text-slate-500 text-[10px]">Chọn</span>
                ) : (
                  <span className={`chip text-[10px] ${points >= a.price ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400'}`}>
                    <Lock size={10} /> {a.price} đ
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Section: backgrounds */}
      {section === 'backgrounds' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {BACKGROUNDS.map((b) => {
            const owned = profile.unlockedBgs.includes(b.id);
            const equipped = profile.bg === b.id;
            return (
              <button
                key={b.id}
                onClick={() => (owned ? equipBackground(b.id) : doBuyBg(b.id))}
                className={`relative rounded-2xl border-2 overflow-hidden transition ${
                  equipped ? 'border-indigo-500' : owned ? 'border-slate-200 hover:border-indigo-300' : 'border-slate-200 hover:border-amber-300'
                }`}
              >
                <div className={`h-16 bg-gradient-to-br ${b.className}`} />
                <div className="p-2 bg-white">
                  <div className="text-[11px] font-medium text-slate-700 text-center">{b.label}</div>
                  {equipped ? (
                    <div className="chip bg-indigo-100 text-indigo-700 text-[10px] w-full justify-center mt-1"><CheckCircle2 size={10} /> Đang dùng</div>
                  ) : owned ? (
                    <div className="chip bg-slate-100 text-slate-500 text-[10px] w-full justify-center mt-1">Chọn</div>
                  ) : (
                    <div className={`chip text-[10px] w-full justify-center mt-1 ${points >= b.price ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400'}`}>
                      <Lock size={10} /> {b.price} điểm
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
