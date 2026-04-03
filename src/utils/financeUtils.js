export const calculateSummary = (transactions) => {
  return transactions.reduce(
    (acc, t) => {
      const amount = Number(t.amount);
      if (t.type === 'income') {
        acc.income += amount;
      } else {
        acc.expenses += amount;
      }
      return acc;
    },
    { income: 0, expenses: 0 }
  );
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const getCategoryData = (transactions) => {
  const categories = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    if (categories[t.category]) {
      categories[t.category] += Number(t.amount);
    } else {
      categories[t.category] = Number(t.amount);
    }
  });
  
  return Object.keys(categories).map(name => ({
    name,
    value: categories[name]
  })).sort((a, b) => b.value - a.value);
};

export const getTimelineData = (transactions) => {
  const datesObj = {};
  
  // Sort transactions by date ascending
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  let currentBalance = 0;
  
  sorted.forEach(t => {
    const amount = Number(t.amount);
    if (t.type === 'income') {
      currentBalance += amount;
    } else {
      currentBalance -= amount;
    }
    
    // We store the balance at the end of each day
    datesObj[t.date] = currentBalance;
  });
  
  return Object.keys(datesObj).map(date => ({
    date,
    balance: datesObj[date]
  }));
};
