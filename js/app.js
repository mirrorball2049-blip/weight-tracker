// === 12-Week Weight Loss Plan Data ===
const PLAN_DATA = [
  {
    phase: '适应期 — 建立习惯',
    phaseSub: '第 1-4 周 · 戒糖戒零食，恢复运动节奏',
    phaseColor: '#4A90D9',
    weeks: [
      { week: 1, target: 87.5, diet: '戒掉所有含糖饮料和零食。三餐定时，晚餐19:30前吃完。每天喝水2L以上。',
        exercise: ['周一：快走30分钟（保持心率120+）', '周三：快走30分钟 + 基础拉伸10分钟', '周五：快走30分钟'],
        sleep: '固定23:00前上床，7:00起床。睡前1小时放下手机。' },
      { week: 2, target: 86.5, diet: '每餐保证蛋白质（掌心大小）+ 蔬菜200g。用粗粮替代一半白米饭。',
        exercise: ['周一：快走35分钟 + 俯卧撑3×12、深蹲3×15', '周三：快走35分钟 + 平板支撑3×30秒', '周五：快走35分钟 + 全身拉伸'],
        sleep: '维持23:00入睡。睡前改为阅读，不刷短视频。午休≤30分钟。' },
      { week: 3, target: 85.8, diet: '开始简单记录每日饮食（拍照或备忘录）。控制油盐，少吃外卖。',
        exercise: ['周一：快走+慢跑交替25分钟 + 俯卧撑3×15、深蹲3×20', '周三：慢跑20分钟 + 卷腹3×15、臀桥3×15', '周五：快走35分钟 + 核心训练'],
        sleep: '建立睡前仪式：22:30洗漱 → 阅读 → 22:50熄灯。不把手机带进卧室。' },
      { week: 4, target: 85.0, diet: '学会简单的meal prep（提前备菜）。每周最多1次放纵餐。饭前喝一杯水。',
        exercise: ['周一：慢跑25分钟 + 上肢力量（俯卧撑、桌子划船各3×15）', '周三：慢跑25分钟 + 下肢力量（深蹲3×20、弓步蹲3×12）', '周五：慢跑30分钟 + 全身拉伸'],
        sleep: '本周重点：周末也保持相同作息，不熬夜。评估第一阶段睡眠质量。' },
    ],
  },
  {
    phase: '提升期 — 加速燃脂',
    phaseSub: '第 5-8 周 · 增加运动频次，优化饮食结构',
    phaseColor: '#27AE60',
    weeks: [
      { week: 5, target: 84.0, diet: '热量控制在1800-1900kcal。开始用App记录营养素（蛋白质≥130g）。减少精制碳水。',
        exercise: ['周一：慢跑30分钟 + 上肢力量', '周三：HIIT入门15分钟（开合跳、高抬腿、登山者 各30秒/休30秒 ×3轮）', '周五：慢跑30分钟 + 核心训练', '周六：快走40分钟'],
        sleep: '维持22:30入睡。运动后酸痛可睡前泡脚10分钟。' },
      { week: 6, target: 83.0, diet: '尝试16:8间歇性断食（进食窗口10:00-18:00）。早餐以蛋白质为主，戒深夜零食。',
        exercise: ['周一：慢跑30分钟 + 哑铃/弹力带力量训练', '周三：HIIT 18分钟（波比跳+开合跳+登山者 各40秒/休20秒 ×3轮）', '周五：慢跑35分钟 + 下肢力量', '周六：骑行/游泳 40分钟'],
        sleep: '睡前10分钟冥想（推荐潮汐App）。保持卧室凉爽（18-22°C）、黑暗。' },
      { week: 7, target: 82.0, diet: '每餐先吃蔬菜→蛋白质→碳水。细嚼慢咽（每口20下）。用小碗控制份量。',
        exercise: ['周一：慢跑35分钟 + 全身力量循环', '周三：HIIT 20分钟（4个动作为一组 ×4轮）', '周五：慢跑35分钟 + 核心强化', '周六：球类运动/户外徒步 1小时'],
        sleep: '固定22:30入睡已成习惯。关注深度睡眠时长（可用手环监测）。' },
      { week: 8, target: 81.0, diet: '回顾饮食记录，找出薄弱环节。每周自己做15餐以上。放纵餐控制在600kcal。',
        exercise: ['周一：跑步4km + 上肢力量', '周三：HIIT 22分钟', '周五：跑步4km + 下肢力量', '周六：游泳/跳绳 45分钟'],
        sleep: '第二阶段睡眠评估。没睡够7小时优先补觉而非加练。' },
    ],
  },
  {
    phase: '强化期 — 冲刺目标',
    phaseSub: '第 9-12 周 · 高强度训练，精准控制饮食',
    phaseColor: '#E74C3C',
    weeks: [
      { week: 9, target: 79.5, diet: '热量控制在1700-1800kcal。蛋白质≥140g。运动日正常碳水，休息日低碳水。',
        exercise: ['周一：跑步5km + 全身力量（深蹲、俯卧撑、划船、肩推 各4×12）', '周二：HIIT 25分钟', '周四：跑步5km + 核心训练', '周五：游泳/骑行 50分钟', '周六：自由运动'],
        sleep: '保证7-8小时。高强度训练日可提前到22:00入睡。' },
      { week: 10, target: 78.0, diet: '碳水循环：运动日180g碳水，休息日<120g。蛋白质保持140g+。多喝水。',
        exercise: ['周一：跑步5km + 上肢力量', '周二：HIIT 25分钟（增加强度）', '周四：跑步5km + 下肢力量', '周五：椭圆机/游泳 50分钟', '周六：户外运动 1.5小时'],
        sleep: '训练强度大，关注身体信号。连续两天疲惫则增加30分钟睡眠。' },
      { week: 11, target: 76.5, diet: '维持碳水循环。关注食物质量而非只是热量。多吃天然食物，少加工食品。',
        exercise: ['周一：跑步5km + 全身力量循环', '周二：HIIT 25分钟', '周三：游泳/骑行 45分钟', '周五：跑步6km + 核心强化', '周六：球类/爬山2小时'],
        sleep: '睡前泡脚+冥想。肌肉酸痛严重时睡前轻度拉伸。' },
      { week: 12, target: 75.0, diet: '回顾12周饮食变化，总结适合自己的饮食模式。为长期维持做准备。',
        exercise: ['周一：跑步5km + 全身力量', '周二：HIIT 20分钟（保持而非突破）', '周四：跑步5km + 拉伸', '周六：庆祝运动！做你最喜欢的运动1小时'],
        sleep: '最后一周评估睡眠改善。制定长期睡眠计划：继续保持22:30作息。恭喜完成12周！' },
    ],
  },
];

// Flatten all week targets for lookup
const WEEK_TARGETS = {};
PLAN_DATA.forEach(p => p.weeks.forEach(w => { WEEK_TARGETS[w.week] = w.target; }));

// === App State ===
const STORAGE_KEY = 'weight-tracker-v2';

function getDefaultProfile() {
  return {
    height: 177,
    startWeight: 89,
    targetWeight: 75,
    startDate: '2026-05-05',
  };
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      return {
        profile: { ...getDefaultProfile(), ...data.profile },
        dailyRecords: data.dailyRecords || [],
        weeklyRecords: data.weeklyRecords || [],
      };
    }
  } catch (e) { /* ignore */ }
  return { profile: getDefaultProfile(), dailyRecords: [], weeklyRecords: [] };
}

function saveData(profile, dailyRecords, weeklyRecords) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, dailyRecords, weeklyRecords }));
}

let appData = loadData();
let weightChart = null;

// === Helpers ===
function fmtDate(d) { return d.toISOString().split('T')[0]; }
function todayStr() { return fmtDate(new Date()); }
function getPrevWeighin(week) {
  const { weeklyRecords, profile } = appData;
  const prevRecs = weeklyRecords.filter(r => r.week < week).sort((a, b) => b.week - a.week);
  if (prevRecs.length > 0) return { weight: prevRecs[0].weight, date: prevRecs[0].date };
  return { weight: profile.startWeight, date: profile.startDate };
}

// === Navigation ===
function switchTab(tabName) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(s => s.classList.remove('active'));
  const btn = document.querySelector(`[data-tab="${tabName}"]`);
  if (btn) btn.classList.add('active');
  const section = document.getElementById(`tab-${tabName}`);
  if (section) section.classList.add('active');
  if (tabName === 'dashboard') renderDashboard();
  if (tabName === 'daily') renderDailyTab();
  if (tabName === 'weekly') renderWeeklyTab();
  if (tabName === 'foods') renderFoodsTab();
  if (tabName === 'plan') renderPlan();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// ==================== DASHBOARD ====================
function renderDashboard() {
  const { profile, weeklyRecords, dailyRecords } = appData;
  const sortedW = [...weeklyRecords].sort((a, b) => b.week - a.week);
  const latestW = sortedW[0];
  const currentWeight = latestW ? latestW.weight : profile.startWeight;
  const totalLost = profile.startWeight - currentWeight;
  const totalGoal = profile.startWeight - profile.targetWeight;
  const progressPct = totalGoal > 0 ? Math.min(100, Math.max(0, (totalLost / totalGoal) * 100)) : 0;

  document.getElementById('stat-current').innerHTML = `${currentWeight.toFixed(1)} <span class="stat-unit">kg</span>`;
  const lostEl = document.getElementById('stat-lost');
  lostEl.innerHTML = `${totalLost >= 0 ? totalLost.toFixed(1) : '0.0'} <span class="stat-unit">kg</span>`;
  lostEl.style.color = totalLost > 0 ? 'var(--success)' : 'var(--text)';
  document.getElementById('progress-text').textContent = `${totalLost >= 0 ? totalLost.toFixed(1) : '0.0'} / ${totalGoal.toFixed(1)} kg`;
  document.getElementById('progress-fill').style.width = `${progressPct}%`;

  renderChart(sortedW);
  renderTodayCard(dailyRecords);
  renderDashSuggestion(latestW, dailyRecords);
}

function renderTodayCard(dailyRecords) {
  const today = todayStr();
  const todayRecord = dailyRecords.find(r => r.date === today);
  const el = document.getElementById('today-content');

  if (!todayRecord) {
    el.innerHTML = `
      <p class="today-empty">今天还没有记录</p>
      <button class="btn-sm" onclick="document.querySelector('[data-tab=daily]').click()">去记录</button>
    `;
    return;
  }

  el.innerHTML = `
    <div class="today-item"><span>摄入热量</span><span class="today-val">${todayRecord.calories} kcal</span></div>
    <div class="today-item"><span>运动</span><span class="today-val">${todayRecord.exType || '休息'} ${todayRecord.exDuration > 0 ? todayRecord.exDuration + '分钟' : ''}</span></div>
    ${todayRecord.notes ? `<div class="today-item"><span>备注</span><span>${todayRecord.notes}</span></div>` : ''}
    <button class="btn-sm" onclick="document.querySelector('[data-tab=daily]').click()">修改记录</button>
  `;
}

function renderDashSuggestion(latestW, dailyRecords) {
  const el = document.getElementById('suggestion-content');
  if (!latestW) {
    el.innerHTML = '<p class="suggestion-content">完成第一次称重后，系统将根据你的体重变化和每日饮食运动数据，自动生成个性化建议。</p>';
    return;
  }

  const currentWeek = latestW.week;
  const endDate = latestW.date;

  // Find previous weight using helper
  const prev = getPrevWeighin(currentWeek);
  const prevWeight = prev.weight;
  const prevDate = prev.date;

  const weekDaily = dailyRecords.filter(r => r.date > prevDate && r.date <= endDate);
  const avgCalories = weekDaily.length > 0 ? Math.round(weekDaily.reduce((s, r) => s + r.calories, 0) / weekDaily.length) : 0;
  const exDays = weekDaily.filter(r => r.exType && r.exDuration > 0).length;
  const totalDays = weekDaily.length || 1;

  const actualLoss = prevWeight - latestW.weight;
  const expectedTarget = WEEK_TARGETS[currentWeek] || 75;
  const expectedPrevTarget = WEEK_TARGETS[currentWeek - 1] || appData.profile.startWeight;
  const expectedLoss = expectedPrevTarget - expectedTarget;

  let tagClass, tagText, advice;

  if (actualLoss >= expectedLoss * 1.2) {
    tagClass = 'warn'; tagText = '减重偏快';
    advice = '本周减重速度超过预期。如果感到疲劳或饥饿感强烈，可以适当增加200kcal健康食物（如坚果、牛油果），确保减脂而非减肌肉。';
  } else if (actualLoss >= expectedLoss * 0.7) {
    tagClass = 'good'; tagText = '进度正常';
    advice = '减重进度符合预期，继续保持当前的饮食和运动节奏。你的努力正在产生效果！';
  } else if (actualLoss > 0) {
    tagClass = 'warn'; tagText = '减重偏慢';
    advice = '本周减重速度略低于目标。建议：1) 检查是否有隐形热量摄入（调料、饮料）；2) 增加一次有氧运动；3) 确保每天饮水2L以上促进代谢。';
  } else {
    tagClass = 'bad'; tagText = '体重回升';
    advice = '本周体重有所回升。回顾本周饮食记录，找出可能的原因（放纵餐、作息不规律、运动减少）。下周严格执行饮食计划，确保运动不缺席。偶尔的波动不要气馁，重点是长期趋势！';
  }

  el.innerHTML = `
    <span class="suggestion-tag ${tagClass}">${tagText}</span>
    <p class="suggestion-content">${advice}</p>
    <p class="suggestion-content" style="margin-top:8px;font-size:0.82rem;color:var(--text-light);">
      本周日均热量：<strong>${avgCalories || '无数据'} kcal</strong> ·
      运动天数：<strong>${exDays}/${totalDays}天</strong> ·
      减重：<strong>${actualLoss > 0 ? '-' : '+'}${Math.abs(actualLoss).toFixed(1)} kg</strong>
    </p>
  `;
}

// ==================== CHART ====================
function renderChart(sortedWeeklyRecords) {
  const ctx = document.getElementById('weightChart').getContext('2d');
  if (weightChart) weightChart.destroy();

  const chronological = [...sortedWeeklyRecords].reverse();
  const labels = chronological.map(r => `第${r.week}周`);
  const weights = chronological.map(r => r.weight);
  const targetLine = Array(labels.length).fill(appData.profile.targetWeight);

  labels.unshift('起始');
  weights.unshift(appData.profile.startWeight);
  targetLine.unshift(appData.profile.targetWeight);

  // Project remaining weeks
  if (chronological.length < 12) {
    const lastWeek = chronological.length > 0 ? chronological[chronological.length - 1].week : 0;
    for (let w = lastWeek + 1; w <= 12; w++) {
      labels.push(`第${w}周`);
      weights.push(null);
      targetLine.push(appData.profile.targetWeight);
    }
  }

  weightChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: '实际体重 (kg)',
          data: weights,
          borderColor: '#4A90D9',
          backgroundColor: 'rgba(74,144,217,0.1)',
          fill: true,
          tension: 0.3,
          pointRadius: 5,
          pointBackgroundColor: '#4A90D9',
          spanGaps: false,
        },
        {
          label: '目标体重 (75kg)',
          data: targetLine,
          borderColor: '#27AE60',
          borderDash: [6, 3],
          borderWidth: 2,
          fill: false,
          pointRadius: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y !== null ? ctx.parsed.y.toFixed(1) + ' kg' : '待记录'}`,
          },
        },
      },
      scales: {
        y: {
          min: 70,
          max: 95,
          ticks: { callback: v => v + ' kg' },
        },
      },
    },
  });
  document.getElementById('weightChart').parentElement.style.height = '320px';
}

// ==================== DAILY RECORD ====================
function renderDailyTab() {
  const { dailyRecords } = appData;
  document.getElementById('d-date').value = todayStr();
  document.getElementById('d-calories').value = '';
  document.getElementById('d-ex-type').value = '';
  document.getElementById('d-ex-duration').value = '0';
  document.getElementById('d-notes').value = '';
  renderDailyList(dailyRecords);
}

function renderDailyList(dailyRecords) {
  const container = document.getElementById('daily-list');
  const sorted = [...dailyRecords].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7);

  if (sorted.length === 0) {
    container.innerHTML = '<p class="daily-empty">暂无记录，开始记录你的第一天吧！</p>';
    return;
  }

  container.innerHTML = sorted.map(r => `
    <div class="daily-item">
      <span class="daily-item-date">${r.date.slice(5)}</span>
      <span class="daily-item-info">
        <strong>${r.calories} kcal</strong>
        ${r.exType ? `<span class="daily-item-ex"> · ${r.exType} ${r.exDuration}分钟</span>` : ''}
      </span>
      <button class="daily-item-del" data-id="${r.id}">删除</button>
    </div>
  `).join('');

  container.querySelectorAll('.daily-item-del').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('确定删除这条记录吗？')) {
        appData.dailyRecords = appData.dailyRecords.filter(r => r.id !== parseInt(btn.dataset.id));
        saveData(appData.profile, appData.dailyRecords, appData.weeklyRecords);
        renderDailyList(appData.dailyRecords);
        renderDashboard();
      }
    });
  });
}

document.getElementById('daily-form').addEventListener('submit', e => {
  e.preventDefault();
  const date = document.getElementById('d-date').value;
  const calories = parseInt(document.getElementById('d-calories').value);
  const exType = document.getElementById('d-ex-type').value;
  const exDuration = parseInt(document.getElementById('d-ex-duration').value) || 0;
  const notes = document.getElementById('d-notes').value.trim();

  if (!date || isNaN(calories)) {
    alert('请填写日期和热量！');
    return;
  }

  // Remove existing record for same date (upsert)
  appData.dailyRecords = appData.dailyRecords.filter(r => r.date !== date);

  appData.dailyRecords.push({
    id: Date.now(),
    date,
    calories,
    exType,
    exDuration,
    notes,
  });

  saveData(appData.profile, appData.dailyRecords, appData.weeklyRecords);
  renderDailyList(appData.dailyRecords);
  renderDashboard();
  document.getElementById('d-calories').value = '';
  document.getElementById('d-ex-type').value = '';
  document.getElementById('d-ex-duration').value = '0';
  document.getElementById('d-notes').value = '';
});

// ==================== WEEKLY WEIGH-IN ====================
function renderWeeklyTab() {
  const { weeklyRecords } = appData;
  const weekSelect = document.getElementById('w-week');
  const existingWeeks = new Set(weeklyRecords.map(r => r.week));

  weekSelect.innerHTML = '<option value="">请选择</option>';
  for (let w = 1; w <= 12; w++) {
    if (!existingWeeks.has(w)) {
      weekSelect.innerHTML += `<option value="${w}">第 ${w} 周</option>`;
    }
  }

  document.getElementById('w-date').value = todayStr();
  document.getElementById('w-weight').value = '';
  document.getElementById('w-notes').value = '';
  renderWeeklyList(weeklyRecords);
}

function renderWeeklyList(weeklyRecords) {
  const container = document.getElementById('weekly-list');
  const sorted = [...weeklyRecords].sort((a, b) => b.week - a.week);

  if (sorted.length === 0) {
    container.innerHTML = '<p class="weekly-empty">暂无称重记录</p>';
    return;
  }

  container.innerHTML = sorted.map(r => {
    const prev = getPrevWeighin(r.week);
    const change = prev.weight - r.weight;
    const changeClass = change > 0 ? 'down' : 'up';
    const changeSign = change > 0 ? '-' : '+';
    return `
      <div class="weekly-item">
        <div class="weekly-item-header">
          <span class="weekly-item-week">第${r.week}周</span>
          <span class="weekly-item-date">${r.date}</span>
          <button class="weekly-item-del" data-id="${r.id}">删除</button>
        </div>
        <div class="weekly-item-header" style="margin-top:4px;">
          <span class="weekly-item-weight">${r.weight.toFixed(1)} kg</span>
          <span class="weekly-item-change ${changeClass}">${changeSign}${Math.abs(change).toFixed(1)} kg</span>
        </div>
        ${r.suggestion ? `<div class="weekly-item-suggestion">${r.suggestion}</div>` : ''}
        ${r.notes ? `<div style="font-size:0.82rem;color:var(--text-light);margin-top:4px;">备注：${r.notes}</div>` : ''}
      </div>
    `;
  }).join('');

  container.querySelectorAll('.weekly-item-del').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('确定删除这条称重记录吗？')) {
        appData.weeklyRecords = appData.weeklyRecords.filter(r => r.id !== parseInt(btn.dataset.id));
        saveData(appData.profile, appData.dailyRecords, appData.weeklyRecords);
        renderWeeklyTab();
        renderDashboard();
      }
    });
  });
}

function generateSuggestion(week, weight) {
  const { dailyRecords } = appData;
  const prev = getPrevWeighin(week);
  const prevWeight = prev.weight;
  const prevDate = prev.date;

  const currentDate = todayStr();
  const actualLoss = prevWeight - weight;
  const expectedTarget = WEEK_TARGETS[week] || 75;

  // Get daily records between prev weigh-in and now
  const weekDaily = dailyRecords.filter(r => r.date > prevDate && r.date <= currentDate);
  const avgCalories = weekDaily.length > 0 ? Math.round(weekDaily.reduce((s, r) => s + r.calories, 0) / weekDaily.length) : 0;
  const exDays = weekDaily.filter(r => r.exType && r.exDuration > 0).length;

  let verdict, icon;
  if (actualLoss >= 1.5) { verdict = '偏快'; icon = '⚡'; }
  else if (actualLoss >= 0.5) { verdict = '正常'; icon = '✅'; }
  else if (actualLoss > 0) { verdict = '偏慢'; icon = '⚠️'; }
  else { verdict = '回升'; icon = '🔴'; }

  let msg = `本周减重 ${actualLoss.toFixed(1)}kg（${verdict}）。`;

  // Daily data insights
  if (weekDaily.length > 0) {
    msg += ` 过去${weekDaily.length}天日均摄入 ${avgCalories} kcal，运动 ${exDays} 天。`;
    if (avgCalories > 2200 && actualLoss < 0.5) {
      msg += ' 建议：日均热量偏高，尝试控制在1800-2000kcal范围。';
    }
    if (exDays < 2 && actualLoss < 0.5) {
      msg += ' 建议：增加运动频率至每周3次以上。';
    }
    if (exDays >= 4 && avgCalories < 1700 && actualLoss > 1.5) {
      msg += ' 注意：热量偏低且运动量大，适当增加蛋白质摄入防止肌肉流失。';
    }
  } else {
    msg += ' 本周无每日记录数据，建议坚持每天记录饮食和运动。';
  }

  // Target comparison
  if (weight <= expectedTarget) {
    msg += ` 体重已达到第${week}周目标（${expectedTarget}kg），继续保持！`;
  } else {
    const gap = weight - expectedTarget;
    msg += ` 距离第${week}周目标（${expectedTarget}kg）还差 ${gap.toFixed(1)}kg，下周加油！`;
  }

  return icon + ' ' + msg;
}

document.getElementById('weekly-form').addEventListener('submit', e => {
  e.preventDefault();
  const week = parseInt(document.getElementById('w-week').value);
  const date = document.getElementById('w-date').value;
  const weight = parseFloat(document.getElementById('w-weight').value);
  const notes = document.getElementById('w-notes').value.trim();

  if (!week || !date || isNaN(weight)) {
    alert('请完整填写周次、日期和体重！');
    return;
  }

  const suggestion = generateSuggestion(week, weight);

  appData.weeklyRecords.push({
    id: Date.now(),
    week,
    date,
    weight,
    notes,
    suggestion,
  });

  saveData(appData.profile, appData.dailyRecords, appData.weeklyRecords);
  alert(`第 ${week} 周称重记录已保存！`);
  switchTab('dashboard');
});

// ==================== 12-WEEK PLAN ====================
function renderPlan() {
  renderPlanOverview();
  renderPlanDetails();
}

function renderPlanOverview() {
  const container = document.getElementById('plan-overview');
  const allWeeks = [];
  PLAN_DATA.forEach(p => allWeeks.push(...p.weeks));

  container.innerHTML = `
    <div class="week-overview-start">
      <span class="week-overview-label">起始</span>
      <span class="week-overview-val">89kg</span>
    </div>
    ${allWeeks.map((w, i) => `
      <div class="week-overview-dot-wrap">
        <div class="week-overview-dot" style="background:${getPhaseColor(w.week)}">${w.week}</div>
        <span class="week-overview-target">${w.target}kg</span>
      </div>
      ${i < allWeeks.length - 1 ? '<div class="week-overview-line"></div>' : ''}
    `).join('')}
    <div class="week-overview-end">
      <span class="week-overview-label">目标</span>
      <span class="week-overview-val goal">75kg</span>
    </div>
  `;
}

function getPhaseColor(week) {
  if (week <= 4) return '#4A90D9';
  if (week <= 8) return '#27AE60';
  return '#E74C3C';
}

function renderPlanDetails() {
  const container = document.getElementById('plan-details');
  container.innerHTML = PLAN_DATA.map(p => `
    <div class="plan-phase-card">
      <div class="plan-phase-header" style="background:${p.phaseColor}">
        <div><h3>${p.phase}</h3><p class="phase-sub">${p.phaseSub}</p></div>
      </div>
      <div class="plan-phase-body">
        <div class="week-cards-grid">
          ${p.weeks.map(w => `
            <div class="week-card">
              <div class="week-card-header">
                <span class="week-badge" style="background:${p.phaseColor}">第${w.week}周</span>
                <span class="week-target">目标 ${w.target}kg</span>
              </div>
              <div class="week-card-section"><h4>饮食要点</h4><p>${w.diet}</p></div>
              <div class="week-card-section"><h4>运动计划</h4><ul>${w.exercise.map(e => `<li>${e}</li>`).join('')}</ul></div>
              <div class="week-card-section"><h4>睡眠要点</h4><p>${w.sleep}</p></div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// ==================== FOOD SEARCH ====================
let currentFoodResults = [];

function renderFoodsTab() {
  document.getElementById('food-search').value = '';
  document.getElementById('food-category').value = '';
  searchFoods();
}

function searchFoods() {
  const query = document.getElementById('food-search')?.value.trim().toLowerCase() || '';
  const category = document.getElementById('food-category')?.value || '';

  let results = FOOD_DB.map((f, i) => ({ ...f, _id: i }));

  if (query) {
    results = results.filter(f =>
      f.n.toLowerCase().includes(query) ||
      f.c.toLowerCase().includes(query) ||
      (f.rn && f.rn.toLowerCase().includes(query))
    );
  }

  if (category) {
    results = results.filter(f => f.c === category);
  }

  // Sort: recommendation high first, then name
  results.sort((a, b) => b.r - a.r || a.n.localeCompare(b.n, 'zh'));

  currentFoodResults = results;
  renderFoodResults(results);
}

function renderFoodResults(results) {
  const container = document.getElementById('foods-results');
  const query = document.getElementById('food-search')?.value.trim() || '';

  if (results.length === 0) {
    container.innerHTML = `<p class="foods-empty">没有找到匹配的食物${query ? '：「' + query + '」' : ''}</p>`;
    return;
  }

  container.innerHTML = `
    <p class="foods-count">找到 <strong>${results.length}</strong> 种食物</p>
    ${results.map(f => renderFoodCard(f)).join('')}
  `;

  // Initialize all calculations
  results.forEach(f => updateFoodCalc(f._id));
}

function renderFoodCard(f) {
  const stars = '★'.repeat(f.r) + '☆'.repeat(5 - f.r);
  return `
    <div class="food-card">
      <div class="food-card-header">
        <span class="food-name">${f.n}</span>
        <span class="food-category">${f.c}</span>
      </div>
      <div class="food-reco">
        <span class="food-stars">${stars}</span>
        <span style="font-size:0.82rem;color:var(--text-light)">推荐指数 ${f.r}/5</span>
      </div>
      <div class="food-reco-note">${f.rn}</div>
      <div class="food-nutrients">
        <div class="food-nutrient">
          <div class="food-nutrient-val">${f.p}</div>
          <div class="food-nutrient-label">热量(kcal)</div>
        </div>
        <div class="food-nutrient">
          <div class="food-nutrient-val">${f.pro || 0}g</div>
          <div class="food-nutrient-label">蛋白质</div>
        </div>
        <div class="food-nutrient">
          <div class="food-nutrient-val">${f.f}g</div>
          <div class="food-nutrient-label">脂肪</div>
        </div>
        <div class="food-nutrient">
          <div class="food-nutrient-val">${f.c2}g</div>
          <div class="food-nutrient-label">碳水</div>
        </div>
      </div>
      <div class="food-nutrients" style="grid-template-columns: repeat(1, 1fr);margin-top:-4px;">
        <div class="food-nutrient" style="display:flex;justify-content:center;gap:16px;">
          <span><span style="font-weight:700">${f.fb || 0}g</span><span class="food-nutrient-label"> 膳食纤维</span></span>
        </div>
      </div>
      <div class="food-calc" id="calc-${f._id}">
        <span style="font-size:0.85rem;color:var(--text-light)">摄入重量</span>
        <input type="number" id="weight-${f._id}" value="100" min="1" max="5000" onchange="updateFoodCalc(${f._id})" oninput="updateFoodCalc(${f._id})">
        <span style="font-size:0.85rem;color:var(--text-light)">g</span>
        <span class="food-calc-result" id="result-${f._id}"></span>
        <button class="btn-add-food" onclick="addFoodToToday(${f._id})">+ 添加到今天</button>
      </div>
    </div>
  `;
}

// Called after card is in DOM to initialize calculation
function updateFoodCalc(foodId) {
  const f = FOOD_DB[foodId];
  const weightEl = document.getElementById(`weight-${foodId}`);
  const resultEl = document.getElementById(`result-${foodId}`);
  if (!weightEl || !resultEl) return;

  const grams = parseFloat(weightEl.value) || 0;
  const ratio = grams / 100;
  const cals = Math.round(f.p * ratio);
  const pro = (f.pro * ratio || 0).toFixed(1);
  const fat = (f.f * ratio).toFixed(1);
  const carb = (f.c2 * ratio).toFixed(1);

  resultEl.innerHTML = `= <strong>${cals} kcal</strong> <span>(${pro}g蛋白 · ${fat}g脂肪 · ${carb}g碳水)</span>`;
}

function addFoodToToday(foodId) {
  const f = FOOD_DB[foodId];
  const weightEl = document.getElementById(`weight-${foodId}`);
  const grams = parseFloat(weightEl?.value) || 100;
  const ratio = grams / 100;
  const cals = Math.round(f.p * ratio);
  const today = todayStr();

  // Find existing today record or create new
  let todayRecord = appData.dailyRecords.find(r => r.date === today);
  if (todayRecord) {
    todayRecord.calories += cals;
    if (!todayRecord.notes) todayRecord.notes = '';
    todayRecord.notes += `\n+ ${f.n} ${grams}g (${cals}kcal)`;
  } else {
    appData.dailyRecords.push({
      id: Date.now(),
      date: today,
      calories: cals,
      exType: '',
      exDuration: 0,
      notes: `${f.n} ${grams}g (${cals}kcal)`,
    });
  }

  saveData(appData.profile, appData.dailyRecords, appData.weeklyRecords);
  renderDashboard();

  // Flash feedback
  const btn = document.querySelector(`.btn-add-food[onclick="addFoodToToday(${foodId})"]`);
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = '已添加 ✓';
    btn.style.background = 'var(--text-light)';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
    }, 1500);
  }
}

// Debounced search input (DOM ready since script loads at end of body)
let searchTimeout;
(function bindFoodSearch() {
  const searchInput = document.getElementById('food-search');
  const catSelect = document.getElementById('food-category');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(searchFoods, 200);
    });
  }
  if (catSelect) {
    catSelect.addEventListener('change', searchFoods);
  }
})();

// ==================== INIT ====================
function init() { renderDashboard(); }
init();
