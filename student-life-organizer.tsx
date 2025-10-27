import React, { useState, useEffect } from 'react';
import { Calendar, BookOpen, CheckSquare, Clock, Target, TrendingUp, Plus, Trash2, Download, Upload, Moon, Sun, Bell, Settings, BarChart3, Award } from 'lucide-react';

export default function StudentLifeOrganizer() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  
  const loadData = (key, defaultValue) => {
    try {
      const saved = sessionStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch {
      return defaultValue;
    }
  };

  const [schedules, setSchedules] = useState(() => loadData('schedules', [
    { id: 1, day: 'الأحد', subject: 'الرياضيات', time: '08:00', room: 'A101', professor: 'د. أحمد محمد' },
    { id: 2, day: 'الأحد', subject: 'الفيزياء', time: '10:00', room: 'B203', professor: 'د. سارة علي' }
  ]));

  const [tasks, setTasks] = useState(() => loadData('tasks', [
    { id: 1, title: 'حل واجب الرياضيات', deadline: '2025-10-20', completed: false, priority: 'high', subject: 'الرياضيات' },
    { id: 2, title: 'قراءة الفصل الثالث - الفيزياء', deadline: '2025-10-18', completed: false, priority: 'medium', subject: 'الفيزياء' }
  ]));

  const [goals, setGoals] = useState(() => loadData('goals', [
    { id: 1, title: 'الحصول على معدل 4.0', progress: 65, category: 'أكاديمي' },
    { id: 2, title: 'إنهاء مشروع التخرج', progress: 30, category: 'مشاريع' }
  ]));

  const [studyHours, setStudyHours] = useState(() => loadData('studyHours', { today: 0, week: 0, month: 0 }));
  
  const [notes, setNotes] = useState(() => loadData('notes', [
    { id: 1, title: 'ملاحظات الرياضيات', content: 'مراجعة المعادلات التفاضلية', date: '2025-10-15', subject: 'الرياضيات' }
  ]));

  const [exams, setExams] = useState(() => loadData('exams', [
    { id: 1, subject: 'الرياضيات', date: '2025-10-25', time: '09:00', room: 'A101', type: 'امتحان نصفي' }
  ]));

  const [settings, setSettings] = useState(() => loadData('settings', {
    notifications: true,
    studyGoal: 5,
    semesterStart: '2025-09-01',
    semesterEnd: '2026-01-15'
  }));

  const [newSchedule, setNewSchedule] = useState({ day: '', subject: '', time: '', room: '', professor: '' });
  const [newTask, setNewTask] = useState({ title: '', deadline: '', priority: 'medium', subject: '' });
  const [newGoal, setNewGoal] = useState({ title: '', progress: 0, category: 'أكاديمي' });
  const [newNote, setNewNote] = useState({ title: '', content: '', subject: '' });
  const [newExam, setNewExam] = useState({ subject: '', date: '', time: '', room: '', type: 'امتحان نصفي' });
  const [todayHours, setTodayHours] = useState(0);

  const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  useEffect(() => {
    sessionStorage.setItem('schedules', JSON.stringify(schedules));
  }, [schedules]);

  useEffect(() => {
    sessionStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    sessionStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    sessionStorage.setItem('studyHours', JSON.stringify(studyHours));
  }, [studyHours]);

  useEffect(() => {
    sessionStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    sessionStorage.setItem('exams', JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    sessionStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  const exportData = () => {
    const data = {
      schedules,
      tasks,
      goals,
      studyHours,
      notes,
      exams,
      settings,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student-organizer-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const importData = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          if (data.schedules) setSchedules(data.schedules);
          if (data.tasks) setTasks(data.tasks);
          if (data.goals) setGoals(data.goals);
          if (data.studyHours) setStudyHours(data.studyHours);
          if (data.notes) setNotes(data.notes);
          if (data.exams) setExams(data.exams);
          if (data.settings) setSettings(data.settings);
          alert('✅ تم استيراد البيانات بنجاح!');
        } catch (error) {
          alert('❌ خطأ في قراءة الملف');
        }
      };
      reader.readAsText(file);
    }
  };

  const addSchedule = () => {
    if (newSchedule.day && newSchedule.subject && newSchedule.time) {
      setSchedules([...schedules, { ...newSchedule, id: Date.now() }]);
      setNewSchedule({ day: '', subject: '', time: '', room: '', professor: '' });
    }
  };

  const deleteSchedule = (id) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  const addTask = () => {
    if (newTask.title && newTask.deadline) {
      setTasks([...tasks, { ...newTask, id: Date.now(), completed: false }]);
      setNewTask({ title: '', deadline: '', priority: 'medium', subject: '' });
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const addGoal = () => {
    if (newGoal.title) {
      setGoals([...goals, { ...newGoal, id: Date.now() }]);
      setNewGoal({ title: '', progress: 0, category: 'أكاديمي' });
    }
  };

  const updateGoalProgress = (id, progress) => {
    setGoals(goals.map(g => g.id === id ? { ...g, progress: parseInt(progress) } : g));
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const addStudyHours = () => {
    if (todayHours > 0) {
      setStudyHours({
        today: studyHours.today + parseFloat(todayHours),
        week: studyHours.week + parseFloat(todayHours),
        month: studyHours.month + parseFloat(todayHours)
      });
      setTodayHours(0);
    }
  };

  const addNote = () => {
    if (newNote.title && newNote.content) {
      setNotes([...notes, { ...newNote, id: Date.now(), date: new Date().toISOString().split('T')[0] }]);
      setNewNote({ title: '', content: '', subject: '' });
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const addExam = () => {
    if (newExam.subject && newExam.date) {
      setExams([...exams, { ...newExam, id: Date.now() }]);
      setNewExam({ subject: '', date: '', time: '', room: '', type: 'امتحان نصفي' });
    }
  };

  const deleteExam = (id) => {
    setExams(exams.filter(e => e.id !== id));
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return darkMode ? 'text-red-400 bg-red-900/30' : 'text-red-600 bg-red-50';
      case 'medium': return darkMode ? 'text-yellow-400 bg-yellow-900/30' : 'text-yellow-600 bg-yellow-50';
      case 'low': return darkMode ? 'text-green-400 bg-green-900/30' : 'text-green-600 bg-green-50';
      default: return darkMode ? 'text-gray-400 bg-gray-800' : 'text-gray-600 bg-gray-50';
    }
  };

  const bgMain = darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100';
  const bgCard = darkMode ? 'bg-gray-800' : 'bg-white';
  const textMain = darkMode ? 'text-gray-100' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-600';
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const avgGoalProgress = goals.length > 0 ? Math.round(goals.reduce((sum, g) => sum + g.progress, 0) / goals.length) : 0;
  const upcomingExams = exams.filter(e => new Date(e.date) >= new Date()).sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className={`min-h-screen ${bgMain} p-4 transition-colors duration-300`} dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className={`${bgCard} rounded-2xl shadow-lg p-6 mb-6`}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-xl">
                <Calendar className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className={`text-3xl font-bold ${textMain} mb-1`}>منظم حياة الطالب الجامعي</h1>
                <p className={textSecondary}>نظم وقتك، حقق أهدافك، وتفوق في دراستك 🎓</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`${bgCard} border-2 ${borderColor} p-3 rounded-xl hover:scale-105 transition-transform`}
              >
                {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-indigo-600" />}
              </button>
              <button
                onClick={exportData}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-xl hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                تصدير
              </button>
              <label className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-xl hover:scale-105 transition-transform flex items-center gap-2 cursor-pointer">
                <Upload className="w-5 h-5" />
                استيراد
                <input type="file" accept=".json" onChange={importData} className="hidden" />
              </label>
            </div>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className={`${bgCard} rounded-xl shadow-md p-5`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`${textSecondary} text-sm mb-1`}>ساعات الدراسة اليوم</p>
                    <p className={`text-3xl font-bold ${textMain}`}>{studyHours.today.toFixed(1)}</p>
                    <p className={`${textSecondary} text-xs mt-1`}>الهدف: {settings.studyGoal} ساعات</p>
                  </div>
                  <Clock className="w-12 h-12 text-indigo-600" />
                </div>
                <div className="mt-3 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full"
                    style={{width: `${Math.min((studyHours.today / settings.studyGoal) * 100, 100)}%`}}
                  ></div>
                </div>
              </div>

              <div className={`${bgCard} rounded-xl shadow-md p-5`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`${textSecondary} text-sm mb-1`}>إنجاز المهام</p>
                    <p className={`text-3xl font-bold ${textMain}`}>{taskCompletionRate}%</p>
                    <p className={`${textSecondary} text-xs mt-1`}>{completedTasks} من {totalTasks}</p>
                  </div>
                  <CheckSquare className="w-12 h-12 text-green-600" />
                </div>
                <div className="mt-3 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-600 to-emerald-600 h-2 rounded-full"
                    style={{width: `${taskCompletionRate}%`}}
                  ></div>
                </div>
              </div>

              <div className={`${bgCard} rounded-xl shadow-md p-5`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`${textSecondary} text-sm mb-1`}>متوسط الأهداف</p>
                    <p className={`text-3xl font-bold ${textMain}`}>{avgGoalProgress}%</p>
                    <p className={`${textSecondary} text-xs mt-1`}>{goals.length} أهداف نشطة</p>
                  </div>
                  <Target className="w-12 h-12 text-purple-600" />
                </div>
                <div className="mt-3 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full"
                    style={{width: `${avgGoalProgress}%`}}
                  ></div>
                </div>
              </div>

              <div className={`${bgCard} rounded-xl shadow-md p-5`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`${textSecondary} text-sm mb-1`}>الامتحانات القادمة</p>
                    <p className={`text-3xl font-bold ${textMain}`}>{upcomingExams.length}</p>
                    <p className={`${textSecondary} text-xs mt-1`}>هذا الشهر</p>
                  </div>
                  <Award className="w-12 h-12 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className={`${bgCard} rounded-xl shadow-md p-5`}>
                <h3 className={`text-xl font-bold ${textMain} mb-4 flex items-center gap-2`}>
                  <CheckSquare className="w-6 h-6 text-indigo-600" />
                  المهام القادمة
                </h3>
                <div className="space-y-2">
                  {tasks.filter(t => !t.completed).slice(0, 5).map(task => (
                    <div key={task.id} className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} flex items-center justify-between`}>
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => toggleTask(task.id)}
                          className="w-5 h-5"
                        />
                        <div>
                          <p className={`${textMain} font-semibold`}>{task.title}</p>
                          <p className={`${textSecondary} text-sm`}>{task.deadline}</p>
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
                        {task.priority === 'high' ? 'عالية' : task.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                      </span>
                    </div>
                  ))}
                  {tasks.filter(t => !t.completed).length === 0 && (
                    <p className={`${textSecondary} text-center py-4`}>🎉 لا توجد مهام معلقة!</p>
                  )}
                </div>
              </div>

              <div className={`${bgCard} rounded-xl shadow-md p-5`}>
                <h3 className={`text-xl font-bold ${textMain} mb-4 flex items-center gap-2`}>
                  <Award className="w-6 h-6 text-orange-600" />
                  الامتحانات القادمة
                </h3>
                <div className="space-y-2">
                  {upcomingExams.slice(0, 5).map(exam => (
                    <div key={exam.id} className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-orange-50 to-red-50'}`}>
                      <p className={`${textMain} font-bold`}>{exam.subject}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <p className={`${textSecondary} text-sm`}>📅 {exam.date}</p>
                        <p className={`${textSecondary} text-sm`}>🕐 {exam.time}</p>
                        <p className={`${textSecondary} text-sm`}>📍 {exam.room}</p>
                      </div>
                    </div>
                  ))}
                  {upcomingExams.length === 0 && (
                    <p className={`${textSecondary} text-center py-4`}>لا توجد امتحانات قادمة</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={`${bgCard} rounded-xl shadow-md mb-6 overflow-x-auto`}>
          <div className="flex min-w-max">
            {[
              { id: 'dashboard', icon: BarChart3, label: 'لوحة التحكم' },
              { id: 'schedule', icon: Calendar, label: 'الجدول' },
              { id: 'tasks', icon: CheckSquare, label: 'المهام' },
              { id: 'goals', icon: Target, label: 'الأهداف' },
              { id: 'study', icon: BookOpen, label: 'الدراسة' },
              { id: 'notes', icon: BookOpen, label: 'الملاحظات' },
              { id: 'exams', icon: Award, label: 'الامتحانات' },
              { id: 'settings', icon: Settings, label: 'الإعدادات' }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-4 px-6 flex items-center justify-center gap-2 transition-all border-b-4 ${
                    activeTab === tab.id
                      ? 'border-indigo-600 text-indigo-600 font-bold bg-indigo-50 dark:bg-indigo-900/30'
                      : `border-transparent ${textSecondary}`
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`${bgCard} rounded-xl shadow-md p-6`}>
          {activeTab === 'schedule' && (
            <div>
              <h2 className={`text-2xl font-bold ${textMain} mb-6`}>الجدول الدراسي الأسبوعي</h2>
              
              <div className={`${darkMode ? 'bg-indigo-900/30' : 'bg-indigo-50'} rounded-lg p-4 mb-6`}>
                <h3 className={`font-bold ${textMain} mb-3`}>إضافة محاضرة جديدة</h3>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  <select
                    value={newSchedule.day}
                    onChange={(e) => setNewSchedule({...newSchedule, day: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  >
                    <option value="">اختر اليوم</option>
                    {days.map(day => <option key={day} value={day}>{day}</option>)}
                  </select>
                  <input
                    type="text"
                    placeholder="اسم المادة"
                    value={newSchedule.subject}
                    onChange={(e) => setNewSchedule({...newSchedule, subject: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <input
                    type="time"
                    value={newSchedule.time}
                    onChange={(e) => setNewSchedule({...newSchedule, time: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <input
                    type="text"
                    placeholder="القاعة"
                    value={newSchedule.room}
                    onChange={(e) => setNewSchedule({...newSchedule, room: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <input
                    type="text"
                    placeholder="اسم الأستاذ"
                    value={newSchedule.professor}
                    onChange={(e) => setNewSchedule({...newSchedule, professor: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                </div>
                <button
                  onClick={addSchedule}
                  className="mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  إضافة محاضرة
                </button>
              </div>

              <div className="space-y-4">
                {days.map(day => {
                  const daySchedules = schedules.filter(s => s.day === day);
                  return (
                    <div key={day} className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4`}>
                      <h3 className={`font-bold ${textMain} mb-3 text-lg flex items-center gap-2`}>
                        <Calendar className="w-5 h-5" />
                        {day}
                      </h3>
                      {daySchedules.length === 0 ? (
                        <p className={`${textSecondary} text-sm`}>لا توجد محاضرات</p>
                      ) : (
                        <div className="space-y-2">
                          {daySchedules.map(schedule => (
                            <div key={schedule.id} className={`${darkMode ? 'bg-gray-600' : 'bg-white'} rounded-lg p-3 flex items-center justify-between shadow`}>
                              <div className="flex items-center gap-4">
                                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg px-3 py-2 font-bold">
                                  {schedule.time}
                                </div>
                                <div>
                                  <p className={`font-bold ${textMain}`}>{schedule.subject}</p>
                                  <div className="flex gap-3 mt-1">
                                    <p className={`text-sm ${textSecondary}`}>📍 {schedule.room}</p>
                                    {schedule.professor && <p className={`text-sm ${textSecondary}`}>👨‍🏫 {schedule.professor}</p>}
                                  </div>
                                </div>
                              </div>
                              <button
                                onClick={() => deleteSchedule(schedule.id)}
                                className="text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div>
              <h2 className={`text-2xl font-bold ${textMain} mb-6`}>المهام والواجبات</h2>
              
              <div className={`${darkMode ? 'bg-indigo-900/30' : 'bg-indigo-50'} rounded-lg p-4 mb-6`}>
                <h3 className={`font-bold ${textMain} mb-3`}>إضافة مهمة جديدة</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input
                    type="text"
                    placeholder="عنوان المهمة"
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <input
                    type="text"
                    placeholder="المادة"
                    value={newTask.subject}
                    onChange={(e) => setNewTask({...newTask, subject: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <input
                    type="date"
                    value={newTask.deadline}
                    onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  >
                    <option value="high">أولوية عالية</option>
                    <option value="medium">أولوية متوسطة</option>
                    <option value="low">أولوية منخفضة</option>
                  </select>
                </div>
                <button
                  onClick={addTask}
                  className="mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  إضافة مهمة
                </button>
              </div>

              <div className="space-y-3">
                {tasks.length === 0 ? (
                  <p className={`${textSecondary} text-center py-8`}>لا توجد مهام حالياً</p>
                ) : (
                  tasks.map(task => (
                    <div key={task.id} className={`rounded-lg p-4 flex items-center justify-between ${task.completed ? 'bg-green-50 dark:bg-green-900/20' : darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <div className="flex items-center gap-4 flex-1">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => toggleTask(task.id)}
                          className="w-5 h-5 rounded border-2 border-indigo-300"
                        />
                        <div className="flex-1">
                          <p className={`font-bold ${task.completed ? 'line-through text-gray-500' : textMain}`}>
                            {task.title}
                          </p>
                          <div className="flex items-center gap-3 mt-1">
                            {task.subject && <p className={`text-sm ${textSecondary}`}>📚 {task.subject}</p>}
                            <p className={`text-sm ${textSecondary}`}>📅 {task.deadline}</p>
                            <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
                              {task.priority === 'high' ? 'عالية' : task.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'goals' && (
            <div>
              <h2 className={`text-2xl font-bold ${textMain} mb-6`}>أهدافك الدراسية</h2>
              
              <div className={`${darkMode ? 'bg-indigo-900/30' : 'bg-indigo-50'} rounded-lg p-4 mb-6`}>
                <h3 className={`font-bold ${textMain} mb-3`}>إضافة هدف جديد</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="عنوان الهدف"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <select
                    value={newGoal.category}
                    onChange={(e) => setNewGoal({...newGoal, category: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  >
                    <option value="أكاديمي">أكاديمي</option>
                    <option value="مشاريع">مشاريع</option>
                    <option value="مهارات">مهارات</option>
                    <option value="شخصي">شخصي</option>
                  </select>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="نسبة الإنجاز"
                    value={newGoal.progress}
                    onChange={(e) => setNewGoal({...newGoal, progress: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                </div>
                <button
                  onClick={addGoal}
                  className="mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  إضافة هدف
                </button>
              </div>

              <div className="space-y-4">
                {goals.length === 0 ? (
                  <p className={`${textSecondary} text-center py-8`}>لم تضف أي أهداف بعد</p>
                ) : (
                  goals.map(goal => (
                    <div key={goal.id} className={`${darkMode ? 'bg-gradient-to-r from-purple-900/30 to-indigo-900/30' : 'bg-gradient-to-r from-purple-50 to-indigo-50'} rounded-lg p-4`}>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className={`font-bold ${textMain}`}>{goal.title}</h3>
                          <p className={`text-sm ${textSecondary}`}>{goal.category}</p>
                        </div>
                        <button
                          onClick={() => deleteGoal(goal.id)}
                          className="text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`flex-1 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
                          <div
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 h-3 rounded-full transition-all"
                            style={{width: `${goal.progress}%`}}
                          ></div>
                        </div>
                        <span className={`font-bold text-indigo-900 dark:text-indigo-300 min-w-[50px]`}>{goal.progress}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={goal.progress}
                        onChange={(e) => updateGoalProgress(goal.id, e.target.value)}
                        className="w-full mt-3"
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'study' && (
            <div>
              <h2 className={`text-2xl font-bold ${textMain} mb-6`}>تتبع ساعات الدراسة</h2>
              
              <div className={`${darkMode ? 'bg-gradient-to-r from-indigo-900/30 to-purple-900/30' : 'bg-gradient-to-r from-indigo-50 to-purple-50'} rounded-lg p-6 mb-6`}>
                <h3 className={`font-bold ${textMain} mb-4`}>إضافة ساعات دراسة اليوم</h3>
                <div className="flex gap-3">
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    placeholder="عدد الساعات"
                    value={todayHours}
                    onChange={(e) => setTodayHours(e.target.value)}
                    className={`flex-1 rounded-lg border-2 ${borderColor} p-3 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain} text-lg`}
                  />
                  <button
                    onClick={addStudyHours}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:scale-105 transition-transform flex items-center gap-2 font-bold"
                  >
                    <Plus className="w-5 h-5" />
                    إضافة
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`${darkMode ? 'bg-gradient-to-br from-blue-900/40 to-indigo-900/40' : 'bg-gradient-to-br from-blue-100 to-indigo-100'} rounded-xl p-6`}>
                  <Clock className={`w-12 h-12 mb-3 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                  <h3 className={textSecondary}>ساعات الدراسة اليوم</h3>
                  <p className={`text-4xl font-bold ${textMain} my-2`}>{studyHours.today.toFixed(1)}</p>
                  <p className={textSecondary}>ساعة</p>
                </div>

                <div className={`${darkMode ? 'bg-gradient-to-br from-purple-900/40 to-pink-900/40' : 'bg-gradient-to-br from-purple-100 to-pink-100'} rounded-xl p-6`}>
                  <TrendingUp className={`w-12 h-12 mb-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                  <h3 className={textSecondary}>ساعات هذا الأسبوع</h3>
                  <p className={`text-4xl font-bold ${textMain} my-2`}>{studyHours.week.toFixed(1)}</p>
                  <p className={textSecondary}>ساعة</p>
                </div>

                <div className={`${darkMode ? 'bg-gradient-to-br from-green-900/40 to-emerald-900/40' : 'bg-gradient-to-br from-green-100 to-emerald-100'} rounded-xl p-6`}>
                  <BarChart3 className={`w-12 h-12 mb-3 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                  <h3 className={textSecondary}>ساعات هذا الشهر</h3>
                  <p className={`text-4xl font-bold ${textMain} my-2`}>{studyHours.month.toFixed(1)}</p>
                  <p className={textSecondary}>ساعة</p>
                </div>
              </div>

              <div className={`mt-6 ${darkMode ? 'bg-yellow-900/30 border-yellow-700' : 'bg-yellow-50 border-yellow-200'} border-2 rounded-lg p-4`}>
                <p className={`${darkMode ? 'text-yellow-400' : 'text-yellow-800'} font-bold`}>💡 نصيحة:</p>
                <p className={`${darkMode ? 'text-yellow-300' : 'text-yellow-700'} mt-1`}>الخبراء ينصحون بدراسة 2-3 ساعات خارج المحاضرات لكل ساعة دراسية في الجدول!</p>
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div>
              <h2 className={`text-2xl font-bold ${textMain} mb-6`}>الملاحظات الدراسية</h2>
              
              <div className={`${darkMode ? 'bg-indigo-900/30' : 'bg-indigo-50'} rounded-lg p-4 mb-6`}>
                <h3 className={`font-bold ${textMain} mb-3`}>إضافة ملاحظة جديدة</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="عنوان الملاحظة"
                      value={newNote.title}
                      onChange={(e) => setNewNote({...newNote, title: e.target.value})}
                      className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                    />
                    <input
                      type="text"
                      placeholder="المادة"
                      value={newNote.subject}
                      onChange={(e) => setNewNote({...newNote, subject: e.target.value})}
                      className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                    />
                  </div>
                  <textarea
                    placeholder="المحتوى..."
                    value={newNote.content}
                    onChange={(e) => setNewNote({...newNote, content: e.target.value})}
                    rows="3"
                    className={`w-full rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                </div>
                <button
                  onClick={addNote}
                  className="mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  إضافة ملاحظة
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {notes.length === 0 ? (
                  <p className={`${textSecondary} text-center py-8 col-span-2`}>لا توجد ملاحظات</p>
                ) : (
                  notes.map(note => (
                    <div key={note.id} className={`${darkMode ? 'bg-gray-700' : 'bg-gradient-to-br from-blue-50 to-indigo-50'} rounded-lg p-4 shadow`}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className={`font-bold ${textMain}`}>{note.title}</h3>
                          {note.subject && <p className={`text-sm ${textSecondary}`}>📚 {note.subject}</p>}
                        </div>
                        <button
                          onClick={() => deleteNote(note.id)}
                          className="text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className={`${textMain} text-sm mb-2`}>{note.content}</p>
                      <p className={`text-xs ${textSecondary}`}>📅 {note.date}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'exams' && (
            <div>
              <h2 className={`text-2xl font-bold ${textMain} mb-6`}>الامتحانات</h2>
              
              <div className={`${darkMode ? 'bg-indigo-900/30' : 'bg-indigo-50'} rounded-lg p-4 mb-6`}>
                <h3 className={`font-bold ${textMain} mb-3`}>إضافة امتحان جديد</h3>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  <input
                    type="text"
                    placeholder="المادة"
                    value={newExam.subject}
                    onChange={(e) => setNewExam({...newExam, subject: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <input
                    type="date"
                    value={newExam.date}
                    onChange={(e) => setNewExam({...newExam, date: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <input
                    type="time"
                    value={newExam.time}
                    onChange={(e) => setNewExam({...newExam, time: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <input
                    type="text"
                    placeholder="القاعة"
                    value={newExam.room}
                    onChange={(e) => setNewExam({...newExam, room: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  />
                  <select
                    value={newExam.type}
                    onChange={(e) => setNewExam({...newExam, type: e.target.value})}
                    className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-700' : 'bg-white'} ${textMain}`}
                  >
                    <option value="امتحان نصفي">امتحان نصفي</option>
                    <option value="امتحان نهائي">امتحان نهائي</option>
                    <option value="كويز">كويز</option>
                  </select>
                </div>
                <button
                  onClick={addExam}
                  className="mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  إضافة امتحان
                </button>
              </div>

              <div className="space-y-3">
                {exams.length === 0 ? (
                  <p className={`${textSecondary} text-center py-8`}>لا توجد امتحانات</p>
                ) : (
                  exams.map(exam => (
                    <div key={exam.id} className={`${darkMode ? 'bg-gradient-to-r from-orange-900/30 to-red-900/30' : 'bg-gradient-to-r from-orange-50 to-red-50'} rounded-lg p-4 flex items-center justify-between`}>
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className={`font-bold ${textMain} text-lg`}>{exam.subject}</h3>
                          <span className={`text-xs px-3 py-1 rounded-full ${darkMode ? 'bg-orange-700 text-orange-200' : 'bg-orange-200 text-orange-800'}`}>
                            {exam.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <p className={`text-sm ${textSecondary}`}>📅 {exam.date}</p>
                          <p className={`text-sm ${textSecondary}`}>🕐 {exam.time}</p>
                          <p className={`text-sm ${textSecondary}`}>📍 {exam.room}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteExam(exam.id)}
                        className="text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h2 className={`text-2xl font-bold ${textMain} mb-6`}>الإعدادات</h2>
              
              <div className="space-y-6">
                <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4`}>
                  <h3 className={`font-bold ${textMain} mb-3`}>هدف الدراسة اليومي</h3>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min="1"
                      max="24"
                      value={settings.studyGoal}
                      onChange={(e) => setSettings({...settings, studyGoal: parseInt(e.target.value)})}
                      className={`rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-600' : 'bg-white'} ${textMain} w-24`}
                    />
                    <span className={textMain}>ساعة يومياً</span>
                  </div>
                </div>

                <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4`}>
                  <h3 className={`font-bold ${textMain} mb-3`}>الفصل الدراسي</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className={`text-sm ${textSecondary} block mb-1`}>تاريخ البداية</label>
                      <input
                        type="date"
                        value={settings.semesterStart}
                        onChange={(e) => setSettings({...settings, semesterStart: e.target.value})}
                        className={`w-full rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-600' : 'bg-white'} ${textMain}`}
                      />
                    </div>
                    <div>
                      <label className={`text-sm ${textSecondary} block mb-1`}>تاريخ النهاية</label>
                      <input
                        type="date"
                        value={settings.semesterEnd}
                        onChange={(e) => setSettings({...settings, semesterEnd: e.target.value})}
                        className={`w-full rounded-lg border-2 ${borderColor} p-2 ${darkMode ? 'bg-gray-600' : 'bg-white'} ${textMain}`}
                      />
                    </div>
                  </div>
                </div>

                <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className={`font-bold ${textMain}`}>التنبيهات</h3>
                      <p className={`text-sm ${textSecondary}`}>تلقي إشعارات للمهام والامتحانات</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications}
                        onChange={(e) => setSettings({...settings, notifications: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>
                </div>

                <div className={`${darkMode ? 'bg-green-900/30 border-green-700' : 'bg-green-50 border-green-200'} border-2 rounded-lg p-4`}>
                  <p className={`${darkMode ? 'text-green-400' : 'text-green-800'} font-bold mb-2`}>✅ تم حفظ جميع البيانات تلقائياً</p>
                  <p className={`${darkMode ? 'text-green-300' : 'text-green-700'} text-sm`}>يتم حفظ جميع بياناتك في المتصفح. استخدم زر "تصدير" لحفظ نسخة احتياطية.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}