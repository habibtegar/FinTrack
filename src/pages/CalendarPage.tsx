import React, { useState, useMemo } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Plus,
  CalendarCheck,
  CalendarX,
  Edit2,
  Tag,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { StatCard } from '../components/dashboard/StatCard';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { CategoryIcon } from '../components/common/CategoryIcon';
import {
  formatCurrency,
  formatDate,
  getTodayDateString,
  MONTH_NAMES_ID,
} from '../utils/formatters';
import type { Transaction } from '../types/finance';

// 7-day columns from Monday to Sunday
const WEEKDAY_NAMES = [
  { short: 'Sen', full: 'Senin' },
  { short: 'Sel', full: 'Selasa' },
  { short: 'Rab', full: 'Rabu' },
  { short: 'Kam', full: 'Kamis' },
  { short: 'Jum', full: 'Jumat' },
  { short: 'Sab', full: 'Sabtu' },
  { short: 'Min', full: 'Minggu' },
];

export const CalendarPage: React.FC = () => {
  const {
    transactions,
    categories,
    userProfile,
    openAddTransactionModal,
    openEditTransactionModal,
  } = useFinance();

  // Active view month & year (0-indexed month)
  const [viewDate, setViewDate] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });

  // Selected date (defaults to today's date YYYY-MM-DD)
  const todayStr = getTodayDateString();
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);

  // Quick lookup category map: id -> Category
  const categoryMap = useMemo(() => {
    const map = new Map<string, (typeof categories)[0]>();
    categories.forEach((cat) => map.set(cat.id, cat));
    return map;
  }, [categories]);

  // Group all transactions by date YYYY-MM-DD
  const transactionsByDate = useMemo(() => {
    const map = new Map<string, Transaction[]>();
    transactions.forEach((tx) => {
      const list = map.get(tx.date) || [];
      list.push(tx);
      map.set(tx.date, list);
    });
    return map;
  }, [transactions]);

  // Navigation handlers for month
  const handlePrevMonth = () => {
    setViewDate((prev) => {
      if (prev.month === 0) {
        return { year: prev.year - 1, month: 11 };
      }
      return { year: prev.year, month: prev.month - 1 };
    });
  };

  const handleNextMonth = () => {
    setViewDate((prev) => {
      if (prev.month === 11) {
        return { year: prev.year + 1, month: 0 };
      }
      return { year: prev.year, month: prev.month + 1 };
    });
  };

  const handleToday = () => {
    const now = new Date();
    setViewDate({ year: now.getFullYear(), month: now.getMonth() });
    setSelectedDate(todayStr);
  };

  // Month-level statistics based on active viewDate
  const monthKey = `${viewDate.year}-${String(viewDate.month + 1).padStart(2, '0')}`;
  const monthName = MONTH_NAMES_ID[viewDate.month] || '';

  const monthTransactions = useMemo(() => {
    return transactions.filter((t) => t.date.startsWith(monthKey));
  }, [transactions, monthKey]);

  const monthIncome = useMemo(() => {
    return monthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [monthTransactions]);

  const monthExpense = useMemo(() => {
    return monthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [monthTransactions]);

  const monthNet = monthIncome - monthExpense;
  const incomeCount = monthTransactions.filter((t) => t.type === 'income').length;
  const expenseCount = monthTransactions.filter((t) => t.type === 'expense').length;

  // Selected date statistics & transactions
  const selectedDateTransactions = useMemo(() => {
    return transactionsByDate.get(selectedDate) || [];
  }, [transactionsByDate, selectedDate]);

  const selectedDateIncome = useMemo(() => {
    return selectedDateTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [selectedDateTransactions]);

  const selectedDateExpense = useMemo(() => {
    return selectedDateTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [selectedDateTransactions]);

  // Compute Calendar Grid Days (Senin - Minggu)
  const calendarCells = useMemo(() => {
    const { year, month } = viewDate;
    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Monday-based day of week: Monday = 0, Sunday = 6
    const startDayOfWeek = (firstDayOfMonth.getDay() + 6) % 7;

    // Previous month trailing days
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    const prevDays: {
      day: number;
      dateStr: string;
      isCurrentMonth: boolean;
    }[] = [];

    const prevMonthVal = month === 0 ? 11 : month - 1;
    const prevYearVal = month === 0 ? year - 1 : year;
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const d = daysInPrevMonth - i;
      const dateStr = `${prevYearVal}-${String(prevMonthVal + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      prevDays.push({ day: d, dateStr, isCurrentMonth: false });
    }

    // Current month days
    const currentDays: {
      day: number;
      dateStr: string;
      isCurrentMonth: boolean;
    }[] = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      currentDays.push({ day: d, dateStr, isCurrentMonth: true });
    }

    // Next month leading days to complete row of 7
    const totalFilled = prevDays.length + currentDays.length;
    const remainingDays = (7 - (totalFilled % 7)) % 7;
    const nextDays: {
      day: number;
      dateStr: string;
      isCurrentMonth: boolean;
    }[] = [];

    const nextMonthVal = month === 11 ? 0 : month + 1;
    const nextYearVal = month === 11 ? year + 1 : year;
    for (let d = 1; d <= remainingDays; d++) {
      const dateStr = `${nextYearVal}-${String(nextMonthVal + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      nextDays.push({ day: d, dateStr, isCurrentMonth: false });
    }

    return [...prevDays, ...currentDays, ...nextDays];
  }, [viewDate]);

  return (
    <div className="ft-page ft-calendar-page">
      {/* 1. Page Header */}
      <div className="ft-page-header">
        <div>
          <span className="ft-eyebrow">Linimasa Harian</span>
          <h2 className="ft-page-title">
            Kalender <span className="ft-serif-accent">Transaksi</span>
          </h2>
          <p className="ft-page-subtitle">
            Pantau arus kas harian dan rincian transaksi Anda per tanggal secara visual.
          </p>
        </div>

        <div className="ft-calendar-header-actions">
          <Button
            variant="primary"
            leftIcon={<Plus size={16} />}
            onClick={openAddTransactionModal}
          >
            Tambah Transaksi
          </Button>
        </div>
      </div>

      {/* 2. Monthly Summary Cards (3 Cards) */}
      <div className="ft-stats-grid ft-calendar-stats-grid">
        {/* Total Pemasukan Bulanan */}
        <StatCard
          title="Total Pemasukan"
          amount={formatCurrency(
            monthIncome,
            userProfile.currencySymbol,
            userProfile.currency
          )}
          subtitle={`${incomeCount} transaksi masuk`}
          icon={<TrendingUp size={20} />}
          iconColor="#16A34A"
          iconBg="rgba(22, 163, 74, 0.12)"
          badgeText={`Bulan ${monthName}`}
          badgeType="positive"
        />

        {/* Total Pengeluaran Bulanan */}
        <StatCard
          title="Total Pengeluaran"
          amount={formatCurrency(
            monthExpense,
            userProfile.currencySymbol,
            userProfile.currency
          )}
          subtitle={`${expenseCount} transaksi keluar`}
          icon={<TrendingDown size={20} />}
          iconColor="#DC2626"
          iconBg="rgba(220, 38, 38, 0.12)"
          badgeText={`Bulan ${monthName}`}
          badgeType="negative"
        />

        {/* Jumlah Transaksi Bulanan */}
        <StatCard
          title="Total Transaksi"
          amount={`${monthTransactions.length} Transaksi`}
          subtitle={`Selisih: ${monthNet >= 0 ? '+' : ''}${formatCurrency(
            monthNet,
            userProfile.currencySymbol,
            userProfile.currency
          )}`}
          icon={<CalendarDays size={20} />}
          iconColor="#3478F6"
          iconBg="rgba(52, 120, 246, 0.12)"
          badgeText={monthNet >= 0 ? 'Surplus' : 'Defisit'}
          badgeType={monthNet >= 0 ? 'positive' : 'negative'}
        />
      </div>

      {/* 3. Main Calendar & Detail Layout */}
      <div className="ft-calendar-main-layout">
        {/* Left Column: Monthly Calendar View */}
        <Card className="ft-calendar-card" padding="lg">
          {/* Calendar Header with Controls */}
          <div className="ft-cal-header">
            <div className="ft-cal-month-title-wrap">
              <div className="ft-cal-icon-wrap">
                <CalendarDays size={20} />
              </div>
              <h3 className="ft-cal-month-title">
                {monthName} {viewDate.year}
              </h3>
            </div>

            <div className="ft-cal-nav-controls">
              <button
                type="button"
                className="ft-cal-btn-today"
                onClick={handleToday}
                title="Pindah ke hari ini"
              >
                <CalendarCheck size={14} />
                <span>Hari Ini</span>
              </button>

              <div className="ft-cal-btn-group">
                <button
                  type="button"
                  className="ft-cal-nav-btn"
                  onClick={handlePrevMonth}
                  aria-label="Bulan sebelumnya"
                  title="Bulan sebelumnya"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="ft-cal-nav-btn"
                  onClick={handleNextMonth}
                  aria-label="Bulan berikutnya"
                  title="Bulan berikutnya"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Indicator Legend Bar */}
          <div className="ft-cal-legend-bar">
            <div className="ft-cal-legend-item">
              <span className="ft-cal-legend-dot ft-cal-dot-income" />
              <span>Pemasukan</span>
            </div>
            <div className="ft-cal-legend-item">
              <span className="ft-cal-legend-dot ft-cal-dot-expense" />
              <span>Pengeluaran</span>
            </div>
            <div className="ft-cal-legend-item">
              <span className="ft-cal-legend-today-badge" />
              <span>Hari Ini</span>
            </div>
          </div>

          {/* Weekday Names Header (Senin - Minggu) */}
          <div className="ft-cal-weekdays-row" role="row">
            {WEEKDAY_NAMES.map((wd) => (
              <div
                key={wd.short}
                className="ft-cal-weekday-col"
                role="columnheader"
                aria-label={wd.full}
              >
                <span className="ft-cal-weekday-short">{wd.short}</span>
                <span className="ft-cal-weekday-full">{wd.full}</span>
              </div>
            ))}
          </div>

          {/* Calendar Day Grid (7 Columns) */}
          <div className="ft-cal-days-grid" role="grid">
            {calendarCells.map((cell) => {
              const dayTxs = transactionsByDate.get(cell.dateStr) || [];
              const hasIncome = dayTxs.some((t) => t.type === 'income');
              const hasExpense = dayTxs.some((t) => t.type === 'expense');
              const isToday = cell.dateStr === todayStr;
              const isSelected = cell.dateStr === selectedDate;

              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  className={`ft-cal-day-cell ${
                    !cell.isCurrentMonth ? 'ft-cal-day-outside' : ''
                  } ${isToday ? 'ft-cal-day-today' : ''} ${
                    isSelected ? 'ft-cal-day-selected' : ''
                  }`}
                  onClick={() => setSelectedDate(cell.dateStr)}
                  role="gridcell"
                  aria-label={`${cell.day} ${
                    cell.isCurrentMonth ? monthName : ''
                  } ${cell.dateStr}`}
                  aria-selected={isSelected}
                >
                  {/* Day Number */}
                  <div className="ft-cal-day-header">
                    <span className="ft-cal-day-number">{cell.day}</span>
                    {isToday && <span className="ft-cal-today-tag">Hari ini</span>}
                  </div>

                  {/* Transaction Indicators */}
                  <div className="ft-cal-dots-wrap">
                    {hasIncome && (
                      <span
                        className="ft-cal-dot ft-cal-dot-income"
                        title="Ada pemasukan"
                      />
                    )}
                    {hasExpense && (
                      <span
                        className="ft-cal-dot ft-cal-dot-expense"
                        title="Ada pengeluaran"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Right Column: Selected Date Transaction Detail Panel */}
        <Card className="ft-calendar-detail-card" padding="lg">
          {/* Detail Panel Header */}
          <div className="ft-cal-detail-header">
            <div>
              <span className="ft-cal-detail-eyebrow">Rincian Harian</span>
              <h3 className="ft-cal-detail-date">
                {formatDate(selectedDate, userProfile.dateFormat)}
              </h3>
            </div>

            {/* Quick Summary Pill for Selected Date */}
            <div className="ft-cal-detail-day-totals">
              <span className="ft-cal-badge-income" title="Total pemasukan hari ini">
                +{formatCurrency(
                  selectedDateIncome,
                  userProfile.currencySymbol,
                  userProfile.currency
                )}
              </span>
              <span className="ft-cal-badge-expense" title="Total pengeluaran hari ini">
                -{formatCurrency(
                  selectedDateExpense,
                  userProfile.currencySymbol,
                  userProfile.currency
                )}
              </span>
            </div>
          </div>

          {/* Transaction List or Empty State */}
          <div className="ft-cal-detail-body">
            {selectedDateTransactions.length === 0 ? (
              <div className="ft-cal-empty-state">
                <div className="ft-cal-empty-icon">
                  <CalendarX size={34} />
                </div>
                <h4 className="ft-cal-empty-title">Tidak Ada Transaksi</h4>
                <p className="ft-cal-empty-desc">
                  Tidak ada catatan pemasukan atau pengeluaran pada tanggal ini.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Plus size={14} />}
                  onClick={openAddTransactionModal}
                  className="ft-cal-empty-btn"
                >
                  Tambah Transaksi
                </Button>
              </div>
            ) : (
              <div className="ft-cal-tx-list">
                {selectedDateTransactions.map((tx) => {
                  const cat = categoryMap.get(tx.categoryId);
                  const isIncome = tx.type === 'income';

                  return (
                    <div
                      key={tx.id}
                      className="ft-cal-tx-item"
                      onClick={() => openEditTransactionModal(tx)}
                      role="button"
                      tabIndex={0}
                      title="Klik untuk melihat atau mengedit transaksi"
                    >
                      {/* Category Icon */}
                      <div
                        className="ft-cal-tx-icon-wrap"
                        style={{
                          backgroundColor: cat?.color
                            ? `${cat.color}1A`
                            : 'rgba(52, 120, 246, 0.1)',
                          color: cat?.color || '#3478F6',
                        }}
                      >
                        <CategoryIcon name={cat?.icon || 'Tag'} size={18} />
                      </div>

                      {/* Transaction Info */}
                      <div className="ft-cal-tx-info">
                        <span className="ft-cal-tx-title">{tx.title}</span>
                        <div className="ft-cal-tx-meta">
                          <span className="ft-cal-tx-cat">
                            <Tag size={11} />
                            {cat?.name || 'Lainnya'}
                          </span>
                          <span
                            className={`ft-cal-tx-type-pill ${
                              isIncome
                                ? 'ft-cal-pill-income'
                                : 'ft-cal-pill-expense'
                            }`}
                          >
                            {isIncome ? 'Pemasukan' : 'Pengeluaran'}
                          </span>
                        </div>
                        {tx.notes && (
                          <p className="ft-cal-tx-notes">{tx.notes}</p>
                        )}
                      </div>

                      {/* Transaction Amount & Action */}
                      <div className="ft-cal-tx-amount-wrap">
                        <span
                          className={`ft-cal-tx-amount ${
                            isIncome
                              ? 'ft-cal-amount-income'
                              : 'ft-cal-amount-expense'
                          }`}
                        >
                          {isIncome ? '+' : '-'}
                          {formatCurrency(
                            tx.amount,
                            userProfile.currencySymbol,
                            userProfile.currency
                          )}
                        </span>
                        <button
                          type="button"
                          className="ft-cal-tx-edit-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditTransactionModal(tx);
                          }}
                          aria-label={`Edit ${tx.title}`}
                          title="Edit transaksi"
                        >
                          <Edit2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
