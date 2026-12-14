// Global chart reference
let myChart = null;
let currentRange = 7;

// Function to open dashboard
function openDashboard() {
	chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
}

// Helper function to get today's date as YYYY-MM-DD
function getTodayDateString() {
	const today = new Date();
	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, '0');
	const day = String(today.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
}

// Helper function to format date for display
function formatDate(dateStr) {
	const date = new Date(dateStr);
	const month = date.toLocaleString('default', { month: 'short' });
	const day = date.getDate();
	return `${month} ${day}`;
}

// Helper function to get dates for the last N days
function getLastNDays(n) {
	const dates = [];
	const today = new Date();
	
	for (let i = 0; i < n; i++) {
		const date = new Date(today);
		date.setDate(today.getDate() - i);
		const year = date.getFullYear();
		const month = String(date.getMonth() + 1).padStart(2, '0');
		const day = String(date.getDate()).padStart(2, '0');
		dates.push(`${year}-${month}-${day}`);
	}
	
	return dates;
}

// Helper function to parse date string and check if valid
function isValidDateString(str) {
	return /^\d{4}-\d{2}-\d{2}$/.test(str);
}

// Get all daily scores from storage
function getAllDailyScores(callback) {
	chrome.storage.sync.get(null, function(data) {
		const scores = {};
		
		// Filter out non-date keys
		for (const key in data) {
			if (isValidDateString(key)) {
				scores[key] = data[key];
			}
		}
		
		callback(scores);
	});
}

// Get today's score
function getTodayScore(callback) {
	const today = getTodayDateString();
	chrome.storage.sync.get([today], function(data) {
		callback(data[today] || 0);
	});
}

// Initialize the popup
function initializePopup() {
	getTodayScore(function(todayScore) {
		update_co2_meter(todayScore);
		update_co2_comparaison(todayScore);
	});
	
	// Load initial data with default 7-day range
	loadDataForRange(7);
	
	// Set up time range selector
	document.querySelectorAll('.range-btn').forEach(button => {
		button.addEventListener('click', function() {
			// Remove active class from all buttons
			document.querySelectorAll('.range-btn').forEach(btn => {
				btn.classList.remove('active');
			});
			// Add active class to clicked button
			this.classList.add('active');
			// Load data for selected range
			currentRange = parseInt(this.dataset.days);
			loadDataForRange(currentRange);
		});
	});
	
	// Set up storage change listener
	chrome.storage.onChanged.addListener(function(changes, areaName) {
		if (areaName === 'sync') {
			const today = getTodayDateString();
			if (changes[today]) {
				const newScore = changes[today].newValue || 0;
				update_co2_meter(newScore);
				update_co2_comparaison(newScore);
				// Reload the chart with current range
				loadDataForRange(currentRange);
			}
		}
	});
}

// Load data for a specific time range
function loadDataForRange(days) {
	getAllDailyScores(function(allScores) {
		const dates = getLastNDays(days);
		const plotted_data = [];
		const label_day = [];
		const backgrounds = [];
		const borders = [];
		
		let totalCo2 = 0;
		const today = getTodayDateString();
		
		// Process dates in chronological order (oldest first)
		dates.reverse().forEach(dateStr => {
			const score = allScores[dateStr] || 0;
			plotted_data.push(Number(score.toPrecision(2)));
			label_day.push(formatDate(dateStr));
			
			// Highlight today's data
			if (dateStr === today) {
				backgrounds.push('purple');
			} else {
				backgrounds.push('rgba(2, 13, 17, 0.664)');
			}
			borders.push('black');
			
			totalCo2 += score;
		});
		
		// Update total CO2 display
		document.getElementById('total_co2').textContent = `Total (${days} days): ${totalCo2.toFixed(1)}g`;
		
		// Update or create chart
		update_graph(plotted_data, label_day, backgrounds, borders);
	});
}

function update_co2_meter(score) {
	document.getElementById('co2_score').innerHTML = '<p><b>' + score.toFixed(1) + 'g</b> produced today</p>';
}

function update_co2_comparaison(score) {
	if(score < 0.01){
		document.getElementById('equivalent_to').innerHTML = adverstisment_message(
			'mood',
			'you did not emit any co2 today. Bravo!'
		);
	}
	else if (score < 100) {
		document.getElementById('equivalent_to').innerHTML = adverstisment_message(
			'brightness_high',
			'this emission of Co2 can be compared with one of a light bulb running one hour'
		);
	}
	else if (score < 1000) {
		document.getElementById('equivalent_to').innerHTML = adverstisment_message(
			'drive_eta',
			'this emission of Co2 can be compared with one of a car driven during one hour'
		);
	}
	else if (score < 10000) {
		document.getElementById('equivalent_to').innerHTML = adverstisment_message(
			'nature',
			'this emission of Co2 can be compared with the co2 absorbed by a tree in one year'
		);
	}
	else if (score < 300000) {
		document.getElementById('equivalent_to').innerHTML = adverstisment_message(
			'train',
			'this emission of Co2 can be compared with the co2 emitted by a dozen of train journeys'
		);
	}
	else if (score < 1000000) {
		document.getElementById('equivalent_to').innerHTML = adverstisment_message(
			'airplanemode_active',
			'this emission of Co2 can be compared with the co2 emitted by a return flight journey from Paris to New-York'
		);
	}
	else {
		document.getElementById('equivalent_to').innerHTML = adverstisment_message(
			'mood_bad',
			'this emission of Co2 is unmatch'
		);
	}
}

function adverstisment_message(icone, message) {
	return '<span class="material-icons" class="md-48">' + icone + '</span> <h5> <i>' + message + '</i></h5>';
}

function update_graph(data, labels, backgrounds, borders) {
	const ctx = document.getElementById('evolution_co2_emission_graph').getContext('2d');
	
	// Destroy previous chart if it exists
	if (myChart) {
		myChart.destroy();
	}
	
	myChart = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: labels,
			datasets: [{
				label: 'Co2 emissions (g)',
				data: data,
				backgroundColor: backgrounds,
				borderColor: borders,
				borderWidth: 1
			}]
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			scales: {
				y: {
					beginAtZero: true,
					title: {
						display: true,
						text: 'CO2 (g)'
					}
				}
			}
		}
	});
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializePopup);
