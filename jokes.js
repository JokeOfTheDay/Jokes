// ----- Cache DOM references used throughout the app -----

// Joke contents// Joke contents
const setupElement = document.getElementById("setup");
const punchlineElement = document.getElementById("punchline");
const punchlineReveal = document.getElementById("punchline-reveal");
const morePartsElement = document.getElementById("more-parts");

// Explain
const explanationElement = document.getElementById("explanation");
const explanationReveal = document.getElementById("explanation-reveal");
const explanationBox = document.querySelector(".explanation-box");

// Other buttons
const dateElement = document.getElementById("date");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const randomBtn = document.getElementById("random-btn");
const todayBtn = document.getElementById("today-btn");
const shareBtn = document.getElementById("share-btn");

// Rating
const ratingStars = document.querySelectorAll(".star");
const averageRatingElement = document.getElementById("average-rating");
let imageClickCount = 0;

// Comment stuff
const commentBtn = document.getElementById("comment-btn");
const commentPanel = document.getElementById("comment-panel");
const commentNameInput = document.getElementById("comment-name");
const commentTextarea = document.getElementById("comment-text");
const commentSubmitBtn = document.getElementById("comment-submit-btn");
const commentInputSection = document.querySelector(".comment-input-section");
const commentCharCount = document.getElementById("comment-char-count");

// Search shizzle 
const searchBtn = document.getElementById("search-btn");
const searchPanel = document.getElementById("search-panel");
const searchInput = document.getElementById("search-input");
const searchGoBtn = document.getElementById("search-go-btn");
const searchStatus = document.getElementById("search-status");
let lastSearchTerm = "";
let lastMatchIndex = -1;

// Calendar history
const calendarBtn = document.getElementById("calendar-btn");
const calendarPopup = document.getElementById("calendar-popup");
const calendarGrid = document.getElementById("calendar-grid");
const calendarTitle = document.getElementById("calendar-title");
const calendarCloseBtn = document.getElementById("calendar-close-btn");
const calendarPrevBtn = document.getElementById("calendar-prev-btn");
const calendarNextBtn = document.getElementById("calendar-next-btn");
let calendarDate = new Date(); // month currently shown

// one-offs
const dundunduuuun = new Audio("sounds/dundunduuuuun.mp4");

// Rating and Comment API endpoint
const API = "https://joke-ratings.maartenvanbosbeke.workers.dev";



//////// HELPERS start
// Escape user-supplied text before inserting as HTML to prevent XSS
function escapeHtml(str) {
	return String(str ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
}

// Build a "YYYY-MM-DD" key from a Date (used to match jokes by day)
function dateKey(date) {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

// Human-readable date, e.g. "Monday, November 29, 2026"
function formatDate(date) {
	return new Intl.DateTimeFormat("en-US", {
		weekday: "long",
		month: "long",
		day: "numeric",
		year: "numeric"
	}).format(date);
}
//////// HELPERS end




// Only show jokes up to today, newest first (index 0 = today's joke)
const todayKey = dateKey(new Date());
const availableJokes = jokes
	.filter(joke => joke.date <= todayKey)
	.sort((a, b) => b.date.localeCompare(a.date));

let currentIndex = 0;


//////// RATINGS start
// Read/write the current user's own rating for a joke in localStorage
function getUserRating(jokeDate) {
	const stored = localStorage.getItem(`joke-rating-${jokeDate}`);
	return stored ? parseFloat(stored) : null;
}

// Store user's rating for a joke
function storeUserRating(jokeDate, rating) {
	localStorage.setItem(`joke-rating-${jokeDate}`, rating);
}

// Paint the star row to reflect a rating, including half-stars
function updateStarDisplay(rating) {
	ratingStars.forEach(star => {
		const starValue = parseInt(star.getAttribute("data-value"));
		if (rating >= starValue) {
			star.classList.remove("half");
			star.classList.add("active");
		} else if (rating > starValue - 1) {
			star.classList.add("half");
			star.classList.remove("active");
		} else {
			star.classList.remove("active", "half");
		}
	});
}

// Fetch the community average rating from the API and render it
async function fetchAndDisplayAverageRating(jokeDate) {
	try {
		const response = await fetch(`${API}/rating?date=${jokeDate}`);
		const data = await response.json();

		if (data.average && data.count > 0) {
			const average = data.average.toFixed(1);
			const count = data.count;
			averageRatingElement.innerHTML = `
				<div>
					<div class="stars-display">
						<span class="yellow-star">★</span>
						<span>${average} / 5</span>
					</div>
					<div class="rating-text">(${count} ${count === 1 ? "vote" : "votes"})</div>
				</div>
			`;
		} else {
			averageRatingElement.innerHTML = "<div><div class=\"rating-text\">No votes yet</div></div>";
			updateStarDisplay(getUserRating(jokeDate));

		}
	} catch (error) {
		console.error("Could not load average rating:", error);
		averageRatingElement.innerHTML = "<div><div class=\"rating-text\">No votes yet</div></div>";
		updateStarDisplay(getUserRating(jokeDate));
	}
}

// POST the user's rating, persist locally, then refresh the average
async function submitRating(jokeDate, rating) {
	try {
		const response = await fetch(`${API}/rating`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				date: jokeDate,
				rating: rating
			})
		});

		if (response.ok) {
			storeUserRating(jokeDate, rating);
			await fetchAndDisplayAverageRating(jokeDate);
		}
	} catch (error) {
		console.error("Could not submit rating:", error);
	}
}
//////// RATINGS end




//////// SHOW JOKES start
// Render the joke at `index`: text, date, reset reveal state, load ratings,
// and show/hide prev/next buttons at the list boundaries
function showJoke(index) {
	const joke = availableJokes[index];
	imageClickCount = 0;

	if (joke) {
		setupElement.textContent = joke.setup;
		punchlineElement.textContent = joke.punchline;

		explanationElement.textContent = joke.explanation;
		dateElement.textContent = formatDate(new Date(`${joke.date}T12:00:00`));
		morePartsElement.innerHTML = "";
		punchlineReveal.classList.remove("hidden");
		punchlineElement.classList.add("hidden");
		explanationBox.classList.add("hidden");
		explanationElement.classList.add("hidden");
		explanationReveal.classList.remove("hidden");

		updateStarDisplay(getUserRating(joke.date));
		fetchAndDisplayAverageRating(joke.date);
	}


	if (index <= 0) {
		nextBtn.classList.add("hidden");
	} else {
		nextBtn.classList.remove("hidden");
	}

	if (index >= availableJokes.length - 1) {
		prevBtn.classList.add("hidden");
	} else {
		prevBtn.classList.remove("hidden");
	}
}

// Support ?joke=YYYY-MM-DD deep links to open a specific joke
const params = new URLSearchParams(window.location.search);
const requestedDate = params.get("joke");
if (requestedDate) {
	const requestedIndex = availableJokes.findIndex(j => j.date === requestedDate);
	if (requestedIndex !== -1) {
		currentIndex = requestedIndex;
	}
}

showJoke(currentIndex);
commentPanel.classList.remove("hidden");
commentInputSection.classList.add("hidden");
fetchAndDisplayComments(availableJokes[currentIndex].date);


// Reveal punchline: play sound + show image if the joke has one,
// otherwise just reveal the text and the explanation box
punchlineReveal.addEventListener("click", () => {
	const joke = availableJokes[currentIndex];

	if (joke.image) {
		imageClickCount = 1;
		dundunduuuun.play().catch(() => { }); //guard promise rejections
		punchlineElement.innerHTML = `<img src="${joke.image[0]}" alt="punchline" class="punchline-image fullscreen">`;
		punchlineReveal.classList.add("hidden");
		punchlineElement.classList.remove("hidden");
	} else {
		punchlineReveal.classList.add("hidden");
		punchlineElement.classList.remove("hidden");
		if (joke.parts && joke.parts.length > 0) {
			showNextPart(0);
		} else {
			explanationBox.classList.remove("hidden");
		}
	}
});

// Multi-part jokes: `parts: [{ setup, punchline }, ...]` follow the first punchline.
// Show part `i`'s setup plus a clickable prompt; clicking it reveals that part's
// punchline and moves on to the next part (or the explanation after the last one).
function showNextPart(i) {
	const joke = availableJokes[currentIndex];
	const part = joke.parts[i];

	const wrapper = document.createElement("div");
	wrapper.className = "part";

	const setup = document.createElement("p");
	setup.className = "part-setup";
	setup.textContent = part.setup;

	const box = document.createElement("div");
	box.className = "joke-box";

	const reveal = document.createElement("p");
	reveal.className = "part-reveal";
	reveal.textContent = "Click here";

	box.append(reveal);
	wrapper.append(setup, box);
	morePartsElement.append(wrapper);

	reveal.addEventListener("click", () => {
		const punchline = document.createElement("div");
		punchline.className = "part-punchline";
		punchline.textContent = part.punchline;
		reveal.replaceWith(punchline);

		if (i + 1 < joke.parts.length) {
			showNextPart(i + 1);
		} else {
			explanationBox.classList.remove("hidden");
		}
	});
}

// Reveal the explanation text
explanationReveal.addEventListener("click", () => {
	explanationReveal.classList.add("hidden");
	explanationElement.classList.remove("hidden");
});



// Central navigation: switch joke and refresh comments if the panel is open
function goToIndex(index) {
	currentIndex = index;
	showJoke(currentIndex);
	if (!commentPanel.classList.contains("hidden")) {
		fetchAndDisplayComments(availableJokes[currentIndex].date);
	}
}

// Note: list is newest-first, so prev/next are inverted vs. index direction
// older joke (index + 1)
prevBtn.addEventListener("click", () => {
	if (currentIndex < availableJokes.length - 1) goToIndex(currentIndex + 1);
});

// newer joke (index - 1)
nextBtn.addEventListener("click", () => {
	if (currentIndex > 0) goToIndex(currentIndex - 1);
});

// pick a different random joke
randomBtn.addEventListener("click", () => {
	let randomIndex;
	do {
		randomIndex = Math.floor(Math.random() * availableJokes.length);
	} while (randomIndex === currentIndex && availableJokes.length > 1);
	goToIndex(randomIndex);
});

// jump to today's joke (index 0)
todayBtn.addEventListener("click", () => goToIndex(0));


commentBtn.addEventListener("click", () => {
	commentInputSection.classList.toggle("hidden");
});

commentTextarea.addEventListener("input", () => {
	commentCharCount.textContent = commentTextarea.value.length;
});


// Load comments for a joke and render them (names/text are HTML-escaped)
async function fetchAndDisplayComments(jokeDate) {
	try {
		const response = await fetch(`${API}/comment?joke_date=${jokeDate}`);
		const data = await response.json();
		const commentsList = document.getElementById("comments-list");

		if (data.comments && data.comments.length > 0) {
			// escape comments (XSS fix)
			commentsList.innerHTML = data.comments.map(c => `
				<div class="comment-item">
					<div class="comment-author">${escapeHtml(c.name)}</div>
					<div class="comment-text">${escapeHtml(c.comment)}</div>
					<div class="comment-date">${new Date(c.created_at).toLocaleDateString()}</div>
				</div>
			`).join("");

		} else {
			commentsList.innerHTML = '<p class="no-comments">No comments yet</p>';
		}
	} catch (error) {
		console.error("Could not load comments:", error);
		document.getElementById("comments-list").innerHTML = '<p class="no-comments">Could not load comments</p>';
	}
}




// Validate inputs, POST the comment, then refresh the list and reset the form
commentSubmitBtn.addEventListener("click", async () => {
	const name = commentNameInput.value.trim();
	const comment = commentTextarea.value.trim();
	const jokeDate = availableJokes[currentIndex].date;

	if (!name) {
		alert("Please enter your name");
		return;
	}

	if (!comment) {
		alert("Please enter a comment");
		return;
	}

	try {
		commentSubmitBtn.disabled = true;
		commentSubmitBtn.textContent = "Submitting...";

		const response = await fetch(`${API}/comment`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				joke_date: jokeDate,
				name: name,
				comment: comment
			})
		});

		if (response.ok) {
			commentNameInput.value = "";
			commentTextarea.value = "";
			commentCharCount.textContent = "0";
			commentSubmitBtn.textContent = "Comment submitted!";

			// Refresh comments immediately
			await fetchAndDisplayComments(jokeDate);

			setTimeout(() => {
				commentSubmitBtn.textContent = "Submit Comment";
				commentSubmitBtn.disabled = false;
			}, 2000);
		} else {
			alert("Failed to submit comment");
			commentSubmitBtn.textContent = "Submit Comment";
			commentSubmitBtn.disabled = false;
		}
	} catch (error) {
		console.error("Could not submit comment:", error);
		alert("Error submitting comment");
		commentSubmitBtn.textContent = "Submit Comment";
		commentSubmitBtn.disabled = false;
	}
});

// Close button handler
document.getElementById("close-comment-btn").addEventListener("click", () => {
	commentInputSection.classList.add("hidden");
});

// Copy a shareable deep link to this joke to the clipboard
shareBtn.addEventListener("click", () => {
	const joke = availableJokes[currentIndex];
	const url = `${window.location.origin}${window.location.pathname}?joke=${joke.date}`;

	navigator.clipboard.writeText(url).then(() => {
		shareBtn.textContent = "URL copied to clipboard!";
		setTimeout(() => shareBtn.textContent = "Share this joke", 3000);
	}).catch(() => {
		shareBtn.textContent = "Copy failed";
		setTimeout(() => shareBtn.textContent = "Share this joke", 3000);
	});
});

// Star rating functionality with half-star support
ratingStars.forEach((star) => {
	// Hover: detect left/right half of a star to preview half/full ratings
	star.addEventListener("mousemove", (e) => {
		const rect = star.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const isLeftHalf = x < rect.width / 2;

		const starValue = parseInt(star.getAttribute("data-value"));
		const hoverValue = isLeftHalf ? starValue - 0.5 : starValue;

		// Highlight stars based on hover value
		ratingStars.forEach(s => {
			const sValue = parseInt(s.getAttribute("data-value"));
			if (sValue < hoverValue) {
				s.classList.remove("half");
				s.classList.add("hover-active");
			} else if (sValue === Math.ceil(hoverValue) && hoverValue % 1 !== 0) {
				s.classList.add("half", "hover-active");
			} else if (sValue === hoverValue && hoverValue % 1 === 0) {
				s.classList.remove("half");
				s.classList.add("hover-active");
			} else {
				s.classList.remove("hover-active", "half");
			}
		});
	});
});

// Leaving the stars restores the user's stored rating
document.getElementById("rating-stars").addEventListener("mouseleave", () => {
	const userRating = getUserRating(availableJokes[currentIndex].date);
	ratingStars.forEach(star => {
		star.classList.remove("hover-active");
	});
	updateStarDisplay(userRating);
});

// Click: compute half/full value from cursor position and submit it
ratingStars.forEach(star => {
	star.addEventListener("click", (e) => {
		const rect = star.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const isLeftHalf = x < rect.width / 2;

		const starValue = parseInt(star.getAttribute("data-value"));
		const rating = isLeftHalf ? starValue - 0.5 : starValue;
		const joke = availableJokes[currentIndex];

		// Update visual display immediately
		updateStarDisplay(rating);

		// Submit rating to API
		submitRating(joke.date, rating);
	});
});

// Clicking a fullscreen punchline image swaps to the second image
// and reveals the explanation box
document.addEventListener("click", (e) => {
	const img = e.target;
	if (img.classList.contains("punchline-image") && img.classList.contains("fullscreen")) {
		const joke = availableJokes[currentIndex];
		img.src = joke.image[1];
		img.classList.remove("fullscreen");
		explanationBox.classList.remove("hidden");
	}
});

// Ping the counter worker and show the total visitor count
async function updateVisitorCount() {
	try {
		const response = await fetch(
			"https://my-page-counter.maartenvanbosbeke.workers.dev"
		);

		const data = await response.json();

		document.getElementById("visitor-count").textContent = data.count;
	} catch (error) {
		console.error("Could not load visitor count:", error);
		document.getElementById("visitor-count").textContent = "–";
	}
}

updateVisitorCount();



// SEARCH
searchBtn.addEventListener("click", () => {
	searchPanel.classList.toggle("hidden");
	if (!searchPanel.classList.contains("hidden")) {
		searchInput.focus();
	}
});

// Search setup/punchline/explanation; repeating the same term continues
// from the last match and wraps around to the top
function runSearch() {
	const term = searchInput.value.trim().toLowerCase();
	if (!term) {
		return;
	}

	// Start after the current match when repeating the same search; else from the top.
	const startFrom = term === lastSearchTerm ? lastMatchIndex + 1 : 0;

	const matches = (joke) =>
		(joke.setup && joke.setup.toLowerCase().includes(term)) ||
		(joke.punchline && joke.punchline.toLowerCase().includes(term)) ||
		(joke.parts && joke.parts.some(p =>
			(p.setup && p.setup.toLowerCase().includes(term)) ||
			(p.punchline && p.punchline.toLowerCase().includes(term)))) ||
		(joke.explanation && joke.explanation.toLowerCase().includes(term));

	let foundIndex = -1;
	for (let i = startFrom; i < availableJokes.length; i++) {
		if (matches(availableJokes[i])) {
			foundIndex = i;
			break;
		}
	}
	// Wrap around if nothing found after the current position.
	if (foundIndex === -1 && startFrom > 0) {
		for (let i = 0; i < availableJokes.length; i++) {
			if (matches(availableJokes[i])) {
				foundIndex = i;
				break;
			}
		}
	}

	lastSearchTerm = term;

	if (foundIndex === -1) {
		lastMatchIndex = -1;
		searchStatus.textContent = "No jokes found";
		return;
	}

	lastMatchIndex = foundIndex;
	searchStatus.textContent = "";
	currentIndex = foundIndex;
	showJoke(currentIndex);
	if (!commentPanel.classList.contains("hidden")) {
		fetchAndDisplayComments(availableJokes[currentIndex].date);
	}
}

searchGoBtn.addEventListener("click", runSearch);
searchInput.addEventListener("keydown", (e) => {
	if (e.key === "Enter") {
		runSearch();
	}
});
//////// SEARCH end



//////// CALENDAR start
// Map of available joke dates -> index in availableJokes
const jokeIndexByDate = {};
availableJokes.forEach((joke, i) => { jokeIndexByDate[joke.date] = i; });

// Render a month grid; days with jokes are clickable, others disabled
function buildCalendar() {
	const year = calendarDate.getFullYear();
	const month = calendarDate.getMonth();

	calendarTitle.textContent = new Intl.DateTimeFormat("en-US", {
		month: "long",
		year: "numeric"
	}).format(calendarDate);


	// Convert Sunday=0..Saturday=6 to Monday=0..Sunday=6 to make the week start on monday
	const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
	const daysInMonth = new Date(year, month + 1, 0).getDate();

	calendarGrid.innerHTML = "";

	// Leading blanks
	for (let i = 0; i < firstDay; i++) {
		const blank = document.createElement("span");
		blank.className = "calendar-day empty";
		calendarGrid.appendChild(blank);
	}

	for (let day = 1; day <= daysInMonth; day++) {
		const key = dateKey(new Date(year, month, day));
		const cell = document.createElement("span");
		cell.className = "calendar-day";
		cell.textContent = day;

		if (key in jokeIndexByDate) {
			cell.classList.add("has-joke");
			cell.addEventListener("click", () => {
				currentIndex = jokeIndexByDate[key];
				showJoke(currentIndex);
				if (!commentPanel.classList.contains("hidden")) {
					fetchAndDisplayComments(availableJokes[currentIndex].date);
				}
				calendarPopup.classList.add("hidden");
			});
		} else {
			cell.classList.add("disabled");
		}

		calendarGrid.appendChild(cell);
	}
}

calendarCloseBtn.addEventListener("click", () => {
	calendarPopup.classList.add("hidden");
});

calendarPrevBtn.addEventListener("click", () => {
	calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1);
	buildCalendar();
});

calendarNextBtn.addEventListener("click", () => {
	calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1);
	buildCalendar();
});

calendarBtn.addEventListener("click", () => {
	calendarPopup.classList.toggle("hidden");
	if (!calendarPopup.classList.contains("hidden")) {
		calendarDate = new Date(); // reset to current month on open
		buildCalendar();
	}
});

//////// CALENDAR end

