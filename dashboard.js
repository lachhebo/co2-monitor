// Global chart reference
let websiteChart = null;

// Helper function to get today's date as YYYY-MM-DD
function getTodayDateString() {
	const today = new Date();
	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, '0');
	const day = String(today.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
}

// Get website data from storage
function getWebsiteData(callback) {
	chrome.storage.sync.get(['website_data'], function(data) {
		callback(data.website_data || {});
	});
}

// Get today's total CO2
function getTodayTotalCO2(callback) {
	const today = getTodayDateString();
	chrome.storage.sync.get([today], function(data) {
		callback(data[today] || 0);
	});
}

// Format website name for display
function formatWebsiteName(url) {
	// Remove protocol
	let name = url.replace(/^https?:\/\//, '');
	// Remove www. prefix
	name = name.replace(/^www\./, '');
	// Remove path and query
	name = name.split('/')[0];
	// Remove port
	name = name.split(':')[0];
	
	// If it's an IP address, return as is
	if (/^\d+\.\d+\.\d+\.\d+$/.test(name)) {
		return name;
	}
	
	return name;
}

// Get CO2 level for styling
function getCO2Level(co2) {
	if (co2 > 5000) return 'co2-high';
	if (co2 > 1000) return 'co2-medium';
	return 'co2-low';
}

// Sort websites by CO2 emissions (descending)
function sortWebsitesByCO2(websiteData) {
	const websites = [];
	for (const [url, data] of Object.entries(websiteData)) {
		websites.push({
			url: url,
			co2: data.co2 || 0,
			visits: data.visits || 0,
			last_visit: data.last_visit
		});
	}
	
	// Sort by CO2 descending
	websites.sort((a, b) => b.co2 - a.co2);
	
	return websites;
}

// Update total stats
function updateTotalStats(websiteData, todayCO2) {
	const totalWebsites = Object.keys(websiteData).length;
	const totalVisits = Object.values(websiteData).reduce((sum, data) => sum + (data.visits || 0), 0);
	
	document.getElementById('total-co2').textContent = `${todayCO2.toFixed(1)}g`;
	document.getElementById('total-websites').textContent = totalWebsites;
	document.getElementById('total-visits').textContent = totalVisits;
}

// Update top websites list
function updateTopWebsitesList(websites) {
	const list = document.getElementById('top-websites-list');
	
	if (websites.length === 0) {
		list.innerHTML = '<li style="text-align: center; color: #999; padding: 20px;">No data yet. Browse some websites to see your impact!</li>';
		return;
	}
	
	// Take top 20 websites
	const topWebsites = websites.slice(0, 20);
	
	list.innerHTML = topWebsites.map((website, index) => {
		const name = formatWebsiteName(website.url);
		const co2Level = getCO2Level(website.co2);
		
		return `
		<li class="website-item">
			<div class="website-name">#${index + 1} ${name}</div>
			<div class="website-stats">
				<span class="co2-badge ${co2Level}">${website.co2.toFixed(1)}g</span>
				<span style="color: #666;">${website.visits} visits</span>
			</div>
		</li>
		`;
	}).join('');
}

// Update chart with top 10 websites
function updateChart(websites) {
	const ctx = document.getElementById('website-chart').getContext('2d');
	
	// Destroy previous chart if it exists
	if (websiteChart) {
		websiteChart.destroy();
	}
	
	// Take top 10 websites
	const top10 = websites.slice(0, 10);
	
	const labels = top10.map(w => formatWebsiteName(w.url));
	const data = top10.map(w => w.co2);
	const backgroundColors = top10.map(w => {
		const level = getCO2Level(w.co2);
		if (level === 'co2-high') return '#ef9a9a';
		if (level === 'co2-medium') return '#ffcc80';
		return '#a5d6a7';
	});
	
	websiteChart = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: labels,
			datasets: [{
				label: 'CO2 Emissions (g)',
				data: data,
				backgroundColor: backgroundColors,
				borderColor: '#333',
				borderWidth: 1
			}]
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			plugins: {
				legend: {
					display: false
				}
			},
			scales: {
				y: {
					beginAtZero: true,
					title: {
						display: true,
						text: 'CO2 (g)'
					}
				},
				x: {
					maxRotation: 45,
					minRotation: 45
				}
			}
		}
	});
}

// Generate advice based on website data
function generateAdvice(websites) {
	const adviceList = document.getElementById('advice-list');
	
	// General advice
	const generalAdvice = [
		{
			icon: 'video_library',
			text: 'Stream videos at lower resolutions (480p instead of 1080p) to reduce data transfer and CO2 emissions.'
		},
		{
			icon: 'dark_mode',
			text: 'Use dark mode on websites and apps. Dark themes consume less energy on OLED screens.'
		},
		{
			icon: 'schedule',
			text: 'Avoid unnecessary video autoplay. Many websites autoplay videos which consume significant energy.'
		},
		{
			icon: 'wifi',
			text: 'Use WiFi instead of mobile data when possible. WiFi is generally more energy-efficient.'
		},
		{
			icon: 'clean_hands',
			text: 'Clear your browser cache regularly to reduce the amount of data that needs to be reloaded.'
		},
		{
			icon: 'tab',
			text: 'Close unused browser tabs. Each open tab consumes memory and CPU resources.'
		},
		{
			icon: 'adblock',
			text: 'Use an ad blocker. Ads consume significant bandwidth and energy, and many track your browsing.'
		},
		{
			icon: 'bookmark',
			text: 'Bookmark frequently visited sites to avoid repeated searches which consume extra energy.'
		}
	];
	
	// Website-specific advice
	const websiteAdvice = [];
	
	if (websites.length > 0) {
		const topWebsite = websites[0];
		const name = formatWebsiteName(topWebsite.url);
		
		if (name.includes('youtube') || name.includes('youtu')) {
			websiteAdvice.push({
				icon: 'play_circle',
				text: `You're visiting ${name} frequently. Consider: watching at lower quality, disabling autoplay, and using YouTube's "Data Saver" mode.`
			});
		}
		
		if (name.includes('netflix') || name.includes('twitch') || name.includes('hulu')) {
			websiteAdvice.push({
				icon: 'movie',
				text: `Streaming on ${name} consumes significant energy. Try downloading content to watch offline, or reduce video quality.`
			});
		}
		
		if (name.includes('facebook') || name.includes('instagram') || name.includes('twitter')) {
			websiteAdvice.push({
				icon: 'group',
				text: `Social media sites like ${name} load lots of content. Try limiting your time and disabling auto-playing videos.`
			});
		}
		
		if (name.includes('amazon') || name.includes('aliexpress') || name.includes('ebay')) {
			websiteAdvice.push({
				icon: 'shopping_cart',
				text: `Online shopping on ${name} has a carbon footprint. Consider buying locally or consolidating orders to reduce shipping emissions.`
			});
		}
		
		if (name.includes('google') || name.includes('bing')) {
			websiteAdvice.push({
				icon: 'search',
				text: `Search engines like ${name} consume energy with each query. Try to be more precise with your searches to reduce the number of queries.`
			});
		}
		
		// If total CO2 is high
		const totalCO2 = websites.reduce((sum, w) => sum + w.co2, 0);
		if (totalCO2 > 10000) {
			websiteAdvice.push({
				icon: 'warning',
				text: `Your digital carbon footprint is quite high (${totalCO2.toFixed(0)}g). Consider reducing your online time and being more selective about which websites you visit.`
			});
		}
	}
	
	// Combine and display advice
	const allAdvice = [...websiteAdvice, ...generalAdvice];
	
	adviceList.innerHTML = allAdvice.slice(0, 5).map(advice => `
		<div class="advice-item">
			<span class="material-icons advice-icon">${advice.icon}</span>
			<div class="advice-text">${advice.text}</div>
		</div>
	`).join('');
}

// Initialize dashboard
function initializeDashboard() {
	getTodayTotalCO2(function(todayCO2) {
		getWebsiteData(function(websiteData) {
			const websites = sortWebsitesByCO2(websiteData);
			
			updateTotalStats(websiteData, todayCO2);
			updateTopWebsitesList(websites);
			updateChart(websites);
			generateAdvice(websites);
		});
	});
	
	// Set up storage change listener
	chrome.storage.onChanged.addListener(function(changes, areaName) {
		if (areaName === 'sync') {
			const today = getTodayDateString();
			if (changes[today] || changes.website_data) {
				getTodayTotalCO2(function(todayCO2) {
					getWebsiteData(function(websiteData) {
						const websites = sortWebsitesByCO2(websiteData);
						updateTotalStats(websiteData, todayCO2);
						updateTopWebsitesList(websites);
						updateChart(websites);
						generateAdvice(websites);
					});
				});
			}
		}
	});
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeDashboard);
