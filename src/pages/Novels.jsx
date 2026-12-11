import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Calendar, Mail, Globe } from 'lucide-react';
import echoesImg from '../assets/echoes.jpg';
import isolationImg from '../assets/isolation.jpg';
import womenDiedImg from '../assets/women_died.jpg';
import liquidationImg from '../assets/liquidation_cover.jpg';
import cellDivisionImg from '../assets/cell_division.jpg';
import atmosphericImg from '../assets/atmospheric_pressure.jpg';
import { getNovelStats } from '../utils/stats';

const novelsData = [
  {
    id: 'atmospheric-pressure',
    title: 'Pressure',
    titleKr: '기압: 가족 붕괴사',
    chapters: 20,
    tags: ['Psychological Thriller', 'Supernatural'],
    tagsKr: ['초능력', '가족 드라마'],
    desc: 'Mornings in the Miller house begin by weighing the air. A tense psychological thriller in a world where emotion carries lethal physical weight.',
    descKr: '모든 인간이 "기압"이라는 초능력 등급으로 서열화된 세계. 최하위 등급의 소년이 가족을 지배하는 8등급 여동생과 마주한다.',
    cover: atmosphericImg,
  },
  {
    id: 'echoes-of-the-grid',
    title: 'Memories of the Blade',
    titleKr: '칼의 기억',
    chapters: 20,
    tags: ['Historical Fantasy', 'Action', 'Literary'],
    tagsKr: ['역사 판타지', '액션'],
    desc: 'An ancient bronze blade carries the memories and spirits of its past wielders across two thousand years of Korean and Eurasian history.',
    descKr: '고조선부터 현대까지, 2,300년 동안 주인을 바꿔온 한 자루 칼이 기억하는 인간의 역사.',
    cover: echoesImg,
  },
  {
    id: 'isolation',
    title: 'Isolation: Predator in the Dark',
    titleKr: '아무것도 보이지 않는 곳',
    chapters: 20,
    tags: ['Psychological Thriller', 'Death Game'],
    tagsKr: ['사이코 스릴러', '데스게임'],
    desc: 'Four strangers wake in a pitch-black stone ruin beneath the city subway. One of them is a predator — and she is not the only hunter in the dark.',
    descKr: '칠흑 같은 지하 유적에 갇힌 사람들. 연약한 중년 여성의 가면을 쓴 포식자의 생존 게임.',
    cover: isolationImg,
  },
  {
    id: 'the-day',
    title: 'The Day the Women Died',
    titleKr: '여자가 죽었다',
    chapters: 20,
    tags: ['Post-Apocalyptic', 'Survival', 'Mystery'],
    tagsKr: ['포스트 아포칼립스', '미스터리'],
    desc: 'One morning, every woman on Earth ceases to breathe. In a world plunged into sudden collapse, the survivors must confront what remains.',
    descKr: '어느 아침, 지구상의 모든 여성이 동시에 숨을 거뒀다. 남겨진 남자들의 아파트 단지에서 벌어지는 붕괴의 기록.',
    cover: womenDiedImg,
  },
  {
    id: 'liquidation',
    title: 'Liquidation',
    titleKr: '벙커 문 열고 나온 부자들',
    chapters: 30,
    tags: ['Dark Satire', 'Survival', 'Dystopian'],
    tagsKr: ['풍자', '서바이벌'],
    desc: 'After ten years in a luxury doomsday bunker, the hundred richest people on Earth step out into a wild Manhattan. Their money is worthless. Their instincts are not.',
    descKr: '10년 만에 벙커 문을 연 억만장자 100명. 숲 한복판에서 자본주의를 처음부터 다시 발명하기 시작한다.',
    cover: liquidationImg,
  },
  {
    id: 'cell-division',
    title: 'Cell Division and the Universe',
    titleKr: '세포분열과 우주',
    chapters: 20,
    tags: ['Hard Sci-Fi', 'Cosmic Mystery'],
    tagsKr: ['하드 SF', '우주 미스터리'],
    desc: 'A mind-bending hard sci-fi thriller following an MIT quantum biologist as the fabric of reality itself begins to duplicate and divide.',
    descKr: '우주가 세포처럼 분열을 시작했다. 양자생물학자와 천체물리학자가 갈라지는 현실 속에서 살아남으려 한다.',
    cover: cellDivisionImg,
  },
];

const Novels = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('novel_lang') || 'en');
  const toggleLang = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem('novel_lang', nextLang);
  };
  const isKr = lang === 'kr';
  // 전체 누적 및 오늘 총합 계산
  const novelsWithStats = novelsData.map((novel) => {
    const stats = getNovelStats(novel.id);
    return { ...novel, stats };
  });

  const totalAllReads = novelsWithStats.reduce((acc, cur) => acc + cur.stats.total, 0);
  const totalTodayReads = novelsWithStats.reduce((acc, cur) => acc + cur.stats.today, 0);

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>{isKr ? '서재' : 'Library'}</h1>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', background: 'rgba(255, 255, 255, 0.04)', padding: '0.5rem 1.2rem', borderRadius: '30px', border: '1px solid rgba(255, 255, 255, 0.1)', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Eye size={15} color="var(--accent-blue)" /> {isKr ? '총 조회' : 'Total Reads'} <strong style={{ color: '#ffffff' }}>{totalAllReads.toLocaleString()}</strong>
            </span>
            <span style={{ opacity: 0.3 }}>|</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#00ffaa' }}>
              <Calendar size={15} /> {isKr ? '오늘' : "Today's Reads"} <strong>{totalTodayReads.toLocaleString()}</strong>
            </span>
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(255, 255, 255, 0.04)', padding: '0.25rem', borderRadius: '30px', border: '1px solid rgba(255, 255, 255, 0.12)' }}>
            <Globe size={14} color="var(--accent-blue)" style={{ marginLeft: '0.5rem', marginRight: '0.2rem' }} />
            <button
              onClick={() => toggleLang('en')}
              style={{ padding: '0.3rem 0.75rem', borderRadius: '20px', border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 700, background: !isKr ? 'var(--accent-blue)' : 'transparent', color: !isKr ? '#050508' : 'var(--text-secondary)', transition: 'all 0.2s ease' }}
            >EN</button>
            <button
              onClick={() => toggleLang('kr')}
              style={{ padding: '0.3rem 0.75rem', borderRadius: '20px', border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 700, background: isKr ? 'var(--accent-blue)' : 'transparent', color: isKr ? '#050508' : 'var(--text-secondary)', transition: 'all 0.2s ease' }}
            >KR</button>
          </div>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', padding: '2rem' }}>
        {novelsWithStats.map((novel) => (
          <div key={novel.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Link to={`/novels/${novel.id}/1`} className="book-container">
              <div className="book">
                <div className="book-cover">
                  <img src={novel.cover} alt={novel.title} />
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, padding: '10% 1rem 15px 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 75%, rgba(0,0,0,0.8) 100%)', zIndex: 10, justifyContent: 'space-between' }}>
                    <div style={{ textAlign: 'center', width: '100%' }}>
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '2px', fontFamily: '"Georgia", serif', textShadow: '0 4px 12px rgba(0,0,0,1)', lineHeight: '1.3', background: 'linear-gradient(to bottom, #ffffff, #bbbbbb)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {novel.title}
                      </h2>
                      <div style={{ width: '30px', height: '2px', background: 'var(--accent-cyan, #00f0ff)', margin: '14px auto 0 auto', boxShadow: '0 0 10px var(--accent-cyan, #00f0ff)' }}></div>
                    </div>
                    <div style={{ textAlign: 'center', width: '100%' }}>
                      <p style={{ margin: 0, fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '3px', color: '#aaaaaa', textShadow: '0 2px 4px rgba(0,0,0,0.9)', fontFamily: 'sans-serif' }}>Bluemoon393</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
            
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>{isKr ? novel.titleKr : novel.title}</h3>
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                {(isKr ? novel.tagsKr : novel.tags).map(tag => (
                  <span key={tag} style={{ background: 'var(--bg-secondary, rgba(255,255,255,0.05))', color: 'var(--accent-cyan, #00f0ff)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.75rem', border: '1px solid rgba(0, 255, 204, 0.2)' }}>{tag}</span>
                ))}
              </div>
              
              {/* Novel view statistics */}
              <div style={{ display: 'inline-flex', gap: '0.8rem', justifyContent: 'center', alignItems: 'center', margin: '0.4rem 0 0.6rem 0', fontSize: '0.8rem', background: 'rgba(255, 255, 255, 0.04)', padding: '0.25rem 0.8rem', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#00f0ff' }}>
                  <Eye size={13} /> {novel.stats.total.toLocaleString()} {isKr ? '조회' : 'Reads'}
                </span>
                <span style={{ opacity: 0.3 }}>•</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#00ffaa' }}>
                  <Calendar size={13} /> {novel.stats.today.toLocaleString()} {isKr ? '오늘' : 'Today'}
                </span>
              </div>

              <p style={{ color: 'var(--accent-magenta)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{isKr ? `총 ${novel.chapters}화` : `${novel.chapters} Chapters`}</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '290px', lineHeight: '1.55' }}>{isKr ? novel.descKr : novel.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <hr style={{ margin: '4rem 0', border: 'none', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }} />
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2.5rem', textAlign: 'center', background: 'var(--bg-secondary, rgba(255,255,255,0.03))', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <h2 style={{ marginBottom: '1rem', color: 'var(--accent-cyan, #00f0ff)' }}>About the Author | Bluemoon393</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>
          Bluemoon393 is a visionary storyteller exploring the dark intersections of humanity, psychological suspense, and cosmic mystery. 
          From the deep ruins buried beneath city streets to ancient dynasties and post-apocalyptic survival, 
          Bluemoon393's works dive deep into high-tension thrillers, existential fractures, and the unbreakable human spirit. 
          Welcome to the multiverse of stories.
        </p>

        {/* 저자 이메일 문의 배지 */}
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
          <a 
            href="mailto:leebyoungmoo@gmail.com" 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.6rem', 
              padding: '0.75rem 1.6rem', 
              background: 'rgba(0, 240, 255, 0.08)', 
              border: '1px solid #00f0ff', 
              borderRadius: '30px', 
              color: '#ffffff', 
              fontSize: '1rem',
              fontWeight: '500',
              textDecoration: 'none',
              boxShadow: '0 0 15px rgba(0, 240, 255, 0.15)',
              transition: 'all 0.3s ease'
            }}
          >
            <Mail size={18} color="#00f0ff" />
            <span>Author Contact: <strong style={{ color: '#00f0ff' }}>leebyoungmoo@gmail.com</strong></span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Novels;
