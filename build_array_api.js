const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/index.json";
const TODAY = new Date("2026-12-01"); // Treat 1 December 2026 as today's date

async function buildArraysFromAPI() {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    const books = data.books;
    const members = data.members;
    const loans = data.loans;

    // Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books.
    const bookTitleAndGenre = [];
    books.forEach((book) => {
      bookTitleAndGenre.push({
        title: book.title,
        genre: book.genre
      });
    });
    console.log("1. Books { title, genre }:", bookTitleAndGenre);

    // Use map() to build an array of member full names.
    const memberFullNames = members.map((member) =>
      `${member.firstName} ${member.lastName}`
    );
    console.log("2. Member full names:", memberFullNames);

    // Build an array of all the genres, with no duplicates.
    const allGenres = [];
    books.forEach((book) => {
      if (!allGenres.includes(book.genre)) {
        allGenres.push(book.genre);
      }
    });
    console.log("3. Genres (no duplicates):", allGenres);

    // Build an array of the books that are out of stock (available is 0).
    const outOfStockBooks = books.filter((book) => book.available === 0);
    console.log("4. Out of stock books:", outOfStockBooks);

    // Build an array of overdue loans: not yet returned and due before today.
    const overdueLoans = loans.filter((loan) => {
      const isNotReturned = loan.returned === null;
      const isDueBeforeToday = new Date(loan.due) < TODAY;
      return isNotReturned && isDueBeforeToday;
    });
    console.log("5. Overdue loans:", overdueLoans);

    // Combine the members and loans to build an array of { name, totalLoans } objects.
    const memberLoanSummary = members.map((member) => {
      const matchingLoans = loans.filter((loan) => loan.memberId === member.id);
      return {
        name: `${member.firstName} ${member.lastName}`,
        totalLoans: matchingLoans.length
      };
    });
    console.log("6. Member loan summary { name, totalLoans }:", memberLoanSummary);

    // BONUS: display one of the arrays as an HTML list on the page.
    const listElement = document.getElementById("book-list");
    if (listElement) {
      listElement.innerHTML = bookTitleAndGenre
        .map((item) => `<li>${item.title} - ${item.genre}</li>`)
        .join("");
    }
  } catch (error) {
    console.error("Failed to fetch data from Library API:", error);
  }
}

buildArraysFromAPI();