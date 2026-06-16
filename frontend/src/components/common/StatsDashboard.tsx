import { useMemo } from 'react';
import { FileText, Layers, TrendingUp } from 'lucide-react';
import { usePrompt } from '../../hooks/usePrompt';
import { useExecution } from '../../hooks/useExecution';
import { PromptCategory } from '../../constants/enums';

export const StatsDashboard = () => {
  const { prompts } = usePrompt();
  const { executions } = useExecution();

  const categoryDistribution = useMemo(() => {
    const distribution: Record<string, number> = {};
    prompts.forEach((prompt) => {
      distribution[prompt.category] = (distribution[prompt.category] || 0) + 1;
    });
    return Object.entries(distribution)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [prompts]);

  const maxCategoryCount = useMemo(
    () => Math.max(...categoryDistribution.map((item) => item.count), 1),
    [categoryDistribution],
  );

  const last7DaysTrend = useMemo(() => {
    const days: { date: string; label: string; count: number }[] = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const label = `${date.getMonth() + 1}/${date.getDate()}`;
      days.push({ date: dateStr, label, count: 0 });
    }
    executions.forEach((execution) => {
      const execDate = execution.createdAt.split('T')[0];
      const day = days.find((d) => d.date === execDate);
      if (day) day.count++;
    });
    return days;
  }, [executions]);

  const maxTrendCount = useMemo(
    () => Math.max(...last7DaysTrend.map((item) => item.count), 1),
    [last7DaysTrend],
  );

  const totalPrompts = prompts.length;
  const categoryCount = Object.keys(PromptCategory).length;

  return (
    <section className="stats-dashboard">
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon">
            <FileText size={20} />
          </div>
          <div>
            <strong>{totalPrompts}</strong>
            <span>提示词总数</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Layers size={20} />
          </div>
          <div>
            <strong>{categoryCount}</strong>
            <span>分类数量</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <TrendingUp size={20} />
          </div>
          <div>
            <strong>{executions.length}</strong>
            <span>执行总次数</span>
          </div>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-panel">
          <h3>分类分布</h3>
          <div className="category-chart">
            {categoryDistribution.length ? (
              categoryDistribution.map((item) => (
                <div key={item.name} className="category-item">
                  <div className="category-label">
                    <span>{item.name}</span>
                    <span className="category-count">{item.count}</span>
                  </div>
                  <div className="category-bar">
                    <div
                      className="category-bar-fill"
                      style={{ width: `${(item.count / maxCategoryCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="muted">暂无数据</p>
            )}
          </div>
        </div>

        <div className="chart-panel">
          <h3>近 7 天执行趋势</h3>
          <div className="trend-chart">
            <div className="trend-bars">
              {last7DaysTrend.map((day) => (
                <div key={day.date} className="trend-bar-item">
                  <div className="trend-bar-wrapper">
                    <div
                      className="trend-bar-fill"
                      style={{ height: `${(day.count / maxTrendCount) * 100}%` }}
                    />
                  </div>
                  <span className="trend-label">{day.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
