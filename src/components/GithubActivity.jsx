import React, { useEffect, useState, useMemo } from 'react';
import GlassCard from './GlassCard';
import { useLanguage } from '../i18n/useLanguage';
import { GitCommit, ExternalLink, Calendar, Star, GitFork } from 'lucide-react';

const NEON_COLORS = [
  'rgba(255, 255, 255, 0.05)',
  'rgba(236, 72, 153, 0.25)',
  'rgba(236, 72, 153, 0.5)',
  '#ec4899',
  '#a855f7'
];

const GithubActivity = () => {
  const { lang, t, content } = useLanguage();
  const [contributions, setContributions] = useState([]);
  const [totalLastYear, setTotalLastYear] = useState(null);
  const [profileStats, setProfileStats] = useState(null);
  const [recentRepos, setRecentRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchGithubData() {
      try {
        const [contribRes, userRes, reposRes] = await Promise.allSettled([
          fetch('https://github-contributions-api.jogruber.de/v4/Misians?y=last'),
          fetch('https://api.github.com/users/Misians'),
          fetch('https://api.github.com/users/Misians/repos?sort=updated&per_page=4')
        ]);

        if (!isMounted) return;

        if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
          const data = await contribRes.value.json();
          if (data && Array.isArray(data.contributions)) {
            setContributions(data.contributions);
            setTotalLastYear(
              data.total?.lastYear ?? data.contributions.reduce((acc, d) => acc + d.count, 0)
            );
          }
        }

        if (userRes.status === 'fulfilled' && userRes.value.ok) {
          const userData = await userRes.value.json();
          setProfileStats(userData);
        }

        if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
          const reposData = await reposRes.value.json();
          if (Array.isArray(reposData)) {
            setRecentRepos(reposData.slice(0, 3));
          }
        }
      } catch {
        // Silent fallback if offline
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchGithubData();
    return () => {
      isMounted = false;
    };
  }, []);

  const { weeks, monthLabels } = useMemo(() => {
    if (!contributions.length) return { weeks: [], monthLabels: [] };

    const cols = [];
    let currentWeek = [];

    const firstDate = new Date(contributions[0].date + 'T00:00:00');
    const firstDayOfWeek = firstDate.getDay();
    for (let i = 0; i < firstDayOfWeek; i++) {
      currentWeek.push(null);
    }

    contributions.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        cols.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      cols.push(currentWeek);
    }

    const labels = [];
    let lastMonth = -1;
    cols.forEach((week, colIdx) => {
      const firstValid = week.find((d) => d !== null);
      if (firstValid) {
        const m = new Date(firstValid.date + 'T00:00:00').getMonth();
        if (m !== lastMonth) {
          labels.push({ month: t.github.months[m], colIdx });
          lastMonth = m;
        }
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [contributions, t.github.months]);

  const formatDateLocalized = (dateStr) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    if (lang === 'en') return `${m}/${d}/${y}`;
    if (lang === 'zh') return `${y}-${m}-${d}`;
    return `${d}/${m}/${y}`;
  };

  return (
    <section id="github" className="section-band section-github">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.github.eyebrow}</span>
          <h2 className="section-title">{t.github.title}</h2>
          <p className="section-subtitle">
            {t.github.subtitlePrefix}{' '}
            <a
              href={content.personal.links.github}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#ec4899', textDecoration: 'none', fontWeight: 600 }}
            >
              @Misians
            </a>
            .
          </p>
        </div>

        <GlassCard>
          <div className="gh-header">
            <div className="gh-header-left">
              <div className="gh-avatar-badge">
                <GitCommit size={22} color="#34d399" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: '#f8fafc', marginBottom: '0.15rem' }}>
                  {totalLastYear !== null
                    ? t.github.contributionsCount(totalLastYear)
                    : t.github.contributionsFallback}
                </h3>
                <p style={{ fontSize: '0.84rem', color: '#94a3b8' }}>
                  {profileStats
                    ? t.github.publicRepos(profileStats.public_repos)
                    : t.github.publicReposFallback}
                </p>
              </div>
            </div>

            <div className="gh-header-actions">
              <a
                href={content.personal.links.github}
                target="_blank"
                rel="noreferrer"
                className="gh-profile-link"
              >
                <span>{t.github.viewProfile}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="gh-calendar-wrapper">
            {loading ? (
              <div style={{ padding: '2.5rem 0', textAlign: 'center', color: '#94a3b8' }}>
                {t.github.loading}
              </div>
            ) : weeks.length > 0 ? (
              <div className="gh-calendar-scroll">
                <div
                  className="gh-months-row"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, 13px)` }}
                >
                  {weeks.map((_, idx) => {
                    const found = monthLabels.find((m) => m.colIdx === idx);
                    return (
                      <span key={idx} className="gh-month-label">
                        {found ? found.month : ''}
                      </span>
                    );
                  })}
                </div>

                <div className="gh-grid">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="gh-week-col">
                      {week.map((day, dIdx) => {
                        if (!day) {
                          return <span key={dIdx} className="gh-day-cell empty" />;
                        }
                        const bg = NEON_COLORS[day.level] || NEON_COLORS[0];
                        return (
                          <span
                            key={day.date}
                            className={`gh-day-cell level-${day.level}`}
                            style={{
                              backgroundColor: bg,
                              boxShadow:
                                day.level >= 3
                                  ? '0 0 8px rgba(236, 72, 153, 0.5)'
                                  : 'none'
                            }}
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ overflowX: 'auto', padding: '1rem 0', textAlign: 'center' }}>
                <img
                  src="https://ghchart.rshah.org/ec4899/Misians"
                  alt={t.github.fallbackImgAlt}
                  style={{ maxWidth: '100%', minWidth: '680px' }}
                />
              </div>
            )}

            <div className="gh-calendar-footer">
              <div className="gh-tooltip-status">
                <Calendar size={14} color="#ec4899" />
                {hoveredDay ? (
                  <span>
                    <strong>
                      {hoveredDay.count === 0
                        ? t.github.noContrib
                        : `${hoveredDay.count} ${t.github.contribWord(hoveredDay.count)}`}
                    </strong>{' '}
                    {t.github.onDate} {formatDateLocalized(hoveredDay.date)}
                  </span>
                ) : (
                  <span>{t.github.hoverHint}</span>
                )}
              </div>

              <div className="gh-legend">
                <span>{t.github.less}</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    className="gh-day-cell"
                    style={{ backgroundColor: NEON_COLORS[lvl], cursor: 'default' }}
                  />
                ))}
                <span>{t.github.more}</span>
              </div>
            </div>
          </div>

          {recentRepos.length > 0 && (
            <div className="gh-recent-repos">
              <div className="gh-recent-title">
                <GitCommit size={15} color="#ec4899" />
                <span>{t.github.recentReposTitle}</span>
              </div>
              <div className="gh-repos-grid">
                {recentRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="gh-repo-mini-card"
                  >
                    <div className="gh-repo-top">
                      <span className="gh-repo-name">{repo.name}</span>
                      <ExternalLink size={13} color="#64748b" />
                    </div>
                    <p className="gh-repo-desc">
                      {repo.description || t.github.repoFallbackDesc}
                    </p>
                    <div className="gh-repo-meta">
                      {repo.language && (
                        <span className="gh-repo-lang">
                          <span className="lang-dot" />
                          {repo.language}
                        </span>
                      )}
                      <span className="gh-repo-stat">
                        <Star size={12} /> {repo.stargazers_count}
                      </span>
                      <span className="gh-repo-stat">
                        <GitFork size={12} /> {repo.forks_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </GlassCard>
      </div>
    </section>
  );
};

export default GithubActivity;
