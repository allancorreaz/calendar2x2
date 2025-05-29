const startDate = new Date('2025-06-10');
const endDate = new Date('2029-12-31');
const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const holidays = {
  '01-01': 'Confraternização Universal',
  '01-20': 'São Sebastião (RJ)',
  '04-21': 'Tiradentes',
  '05-01': 'Dia do Trabalhador',
  '07-05': 'Aniversário Itaguaí, Rio de Janeiro',
  '09-07': 'Independência do Brasil',
  '10-12': 'Nossa Senhora Aparecida',
  '11-02': 'Finados',
  '11-15': 'Proclamação da República',
  '11-20': 'Consciência Negra (RJ)',
  '12-25': 'Natal'
};

function getWeekNumber(date) {
  const tempDate = new Date(date.getTime());
  tempDate.setHours(0, 0, 0, 0);
  tempDate.setDate(tempDate.getDate() + 3 - ((tempDate.getDay() + 6) % 7));
  const week1 = new Date(tempDate.getFullYear(), 0, 4);
  return 1 + Math.round(((tempDate - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
}

function generateCalendar(year, month) {
  const container = document.getElementById('container');
  container.innerHTML = '';

  let calendarTitle = document.createElement('h2');
  let monthName = new Date(year, month).toLocaleString('default', { month: 'long' });
  calendarTitle.textContent = `${monthName.toUpperCase()} ${year}`;
  container.appendChild(calendarTitle);

  const calendarWrapper = document.createElement('div');
  calendarWrapper.className = 'calendar-wrapper';

  const weeksColumn = document.createElement('div');
  weeksColumn.className = 'weeks-column';

  // Adiciona célula vazia no topo para alinhar com cabeçalho dos dias
  const empty = document.createElement('div');
  empty.style.height = '40px';
  weeksColumn.appendChild(empty);

  const calendar = document.createElement('div');
  calendar.className = 'calendar';

  // Cabeçalhos com dias da semana
  dayNames.forEach(name => {
    const dayName = document.createElement('div');
    dayName.className = 'day-name';
    dayName.textContent = name;
    calendar.appendChild(dayName);
  });

  let firstDay = new Date(year, month, 1);
  let offset = firstDay.getDay();

  let daysInMonth = new Date(year, month + 1, 0).getDate();
  let currentDate = new Date(year, month, 1 - offset);

  const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;
  const monthHolidays = [];

  for (let i = 0; i < totalCells; i++) {
    let cell = document.createElement('div');
    cell.className = 'day';

    if (currentDate.getMonth() === month) {
      const mmdd = currentDate.toISOString().slice(5, 10);
      cell.textContent = currentDate.getDate();

      if (holidays[mmdd]) {
        cell.style.border = '2px solid red';
        monthHolidays.push({
          date: currentDate.getDate(),
          name: holidays[mmdd]
        });
      }

      if (currentDate >= startDate && currentDate <= endDate) {
        const daysSinceStart = Math.floor((currentDate - startDate) / (1000 * 60 * 60 * 24));
        const isWorking = (Math.floor(daysSinceStart / 2) % 2 === 0);
        cell.classList.add(isWorking ? 'work' : 'rest');
      }
    }

    if ((i + 1) % 7 === 0) {
      const weekNum = getWeekNumber(new Date(currentDate));
      const weekLabel = document.createElement('div');
      weekLabel.className = 'week-number';
      weekLabel.textContent = weekNum;
      weeksColumn.appendChild(weekLabel);
    }

    calendar.appendChild(cell);
    currentDate.setDate(currentDate.getDate() + 1);
  }

  calendarWrapper.appendChild(weeksColumn);
  calendarWrapper.appendChild(calendar);
  container.appendChild(calendarWrapper);

  if (monthHolidays.length > 0) {
    const holidayList = document.createElement('div');
    holidayList.className = 'holiday-list';
    holidayList.innerHTML = '<strong>Feriados neste mês:</strong>';
    
    monthHolidays.forEach(holiday => {
      const holidayItem = document.createElement('div');
      holidayItem.className = 'holiday-item';
      holidayItem.textContent = `${holiday.date} - ${holiday.name}`;
      holidayList.appendChild(holidayItem);
    });
    
    container.appendChild(holidayList);
  }
}

function populateMonthSelector() {
  const selector = document.getElementById('monthSelector');
  for (let year = 2025; year <= 2029; year++) {
    for (let month = 0; month < 12; month++) {
      const option = document.createElement('option');
      const monthName = new Date(year, month).toLocaleString('default', { month: 'long' });
      option.value = `${year}-${month}`;
      option.textContent = `${monthName} ${year}`;
      selector.appendChild(option);
    }
  }
  selector.value = '2025-5';
}

document.addEventListener('DOMContentLoaded', () => {
  populateMonthSelector();
  generateCalendar(2025, 5);

  document.getElementById('monthSelector').addEventListener('change', (e) => {
    const [year, month] = e.target.value.split('-').map(Number);
    generateCalendar(year, month);
  });
});
