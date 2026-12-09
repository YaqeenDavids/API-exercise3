const formatDateOffset = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const books = [
  { title: "Things Fall Apart", genre: "Historical Fiction", available: 2 },
  { title: "Dune", genre: "Science Fiction", available: 0 },
  { title: "Kindred", genre: "Science Fiction", available: 3 },
  { title: "Circe", genre: "Fantasy", available: 0 },
];

const members = [
  { id: 1, firstName: "Ada", lastName: "Lovelace" },
  { id: 2, firstName: "Grace", lastName: "Hopper" },
  { id: 3, firstName: "Katherine", lastName: "Johnson" },
];

const loans = [
  { memberId: 1, returned: false, dueDate: formatDateOffset(-1) },
  { memberId: 1, returned: false, dueDate: formatDateOffset(0) },
  { memberId: 2, returned: true, dueDate: formatDateOffset(-3) },
  { memberId: 2, returned: false, dueDate: formatDateOffset(7) },
];

const bookSummaries = [];

books.forEach((book) => {
  bookSummaries.push({
    title: book.title,
    genre: book.genre,
  });
});

console.log(bookSummaries);

const memberNames = members.map(
  (member) => `${member.firstName} ${member.lastName}`,
);

console.log(memberNames);

const uniqueGenres = [...new Set(books.map((book) => book.genre))];

console.log(uniqueGenres);

const outOfStockBooks = books.filter((book) => book.available === 0);

console.log(outOfStockBooks);

const now = new Date();
const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-");

const overdueLoans = loans.filter(
  (loan) => !loan.returned && loan.dueDate < today,
);

console.log(overdueLoans);

const memberLoanTotals = members.map((member) => {
  const totalLoans = loans.filter((loan) => loan.memberId === member.id).length;

  return {
    name: `${member.firstName} ${member.lastName}`,
    totalLoans,
  };
});

console.log(memberLoanTotals);

if (typeof document !== "undefined") {
  const genreList = document.getElementById("genreList");

  if (genreList) {
    const escapeHtml = (value) =>
      String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        };

        return entities[character];
      });

    genreList.innerHTML = `
      <ul>
        ${uniqueGenres.map((genre) => `<li>${escapeHtml(genre)}</li>`).join("")}
      </ul>
    `;
  }
}
