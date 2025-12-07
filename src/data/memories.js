// ==========================================
// PASTE YOUR DATA ARRAY HERE
// ==========================================
// Format: { date: "YYYY-MM-DD", title: "Title", description: "Desc", imageUrl: "link" }
const USER_MEMORIES = [
  // {
  //   id: 1,
  //   date: "2023-12-25",
  //   title: "Christmas 2023",
  //   description: "Family gathering at home.",
  //   imageUrl: "https://images.pexels.com/photos/1557652/pexels-photo-1557652.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
  // },
  // {
  //   id: 2,
  //   date: "2024-01-01",
  //   title: "New Year 2024",
  //   description: "Family gathering at home.",
  //   imageUrl: "https://images.unsplash.com/photo-1497316730643-415fac54a2af?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8"
  // },
];

// ==========================================
// DO NOT EDIT BELOW THIS LINE
// ==========================================

const generateDemoData = () => {
  return Array.from({ length: 2000 }, (_, i) => ({
    id: i,
    date: new Date(2000, 0, 1 + i).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    year: 2000 + Math.floor(i / 100),
    title: `Memory #${i + 1}`,
    description: `This is a beautiful memory from day ${i + 1}. A moment to cherish forever.`,
    imageUrl: `https://picsum.photos/seed/${i}/800/600`,
  }));
};

const processMemories = (data) => {
  if (!data || data.length === 0) return generateDemoData();

  return data.map((item, index) => {
    const dateObj = new Date(item.date);
    return {
      id: item.id || index,
      ...item,
      // Ensure we have a year for filtering
      year: item.year || dateObj.getFullYear() || 'Unknown',
      // Ensure date is formatted nicely if it's a standard string
      date: item.date // Keep original if they want, or format it. Let's trust their string or format if valid date.
    };
  });
};

export const memories = processMemories(USER_MEMORIES);
