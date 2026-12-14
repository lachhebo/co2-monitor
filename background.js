// Global Constants 

const WEBSITE_SCORES = {
	'github.com':{
		'co2': 1.57795650547,
		'energy':0.0033220136957243084,
		'bytes': 1976169
	},
	'youtube.com': {
		'co2': 2.65526655104,
		'energy': 0.006168056824244559,
		'bytes': 3669197
	},
	'facebook.com': {
		'co2': 1.19358859193,
		'energy': 0.0027726490423083303,
		'bytes': 1649368
	},
	'bilibili.com': {
		'co2': 3.31845897436,
		'energy': 0.006986229419708252,
		'bytes': 4155904
	},
	'live.com': {
		'co2': 1.590868930798,
		'energy': 0.003349197749048471,
		'bytes': 1992340
	},
	'baidu.com': {
		'co2': 0.104824523674,
		'energy': 0.00022068320773541925,
		'bytes': 131278
	},
	'google.com': {
		'co2': 0.265093397341,
		'energy': 0.0006157992454245687,
		'bytes': 366321
	},
	'microsoft.com': {
		'co2': 0.594241455663,
		'energy': 0.0012510346435010433,
		'bytes': 744204
	},
	'amazon.com': {
		'co2': 2.51435287832,
		'energy': 0.005293374480679631,
		'bytes': 3148874
	},
	'instagram.com': {
		'co2': 0.65191498585,
		'energy': 0.0013724526017904282,
		'bytes': 816432
	},
	'yahoo.com': {
		'co2': 0.785452508251,
		'energy': 0.0016535842278972267,
		'bytes': 983669
	},
	'bing.com': {
		'co2': 2.4076215541,
		'energy': 0.005068676955997943,
		'bytes': 3015208
	},
	'naver.com': {
		'co2': 1.48237693019,
		'energy': 0.00312079353723675,
		'bytes': 1856469
	},
	'stackoverflow.com': {
		'co2': 0.259762448724,
		'energy': 0.0005468683131039143,
		'bytes': 325316
	},
	'ebay.com': {
		'co2': 1.44092318206,
		'energy': 0.0030335224885493514,
		'bytes': 1804554
	},
	'xvideos.com': {
		'co2': 0.638390915119,
		'energy': 0.0013439808739349245,
		'bytes': 799495
	},
	'qq.com': {
		'co2': 1.11262850103,
		'energy': 0.002342375791631639,
		'bytes': 1393411
	},
	'duckduckgo.com': {
		'co2': 0.207221970409,
		'energy': 0.000481366696767509,
		'bytes': 286351
	},
	'whatsapp.com': {
		'co2': 0.963747143047,
		'energy': 0.0020289413537830114,
		'bytes': 1206958
	},
	'xnxx.com': {
		'co2': 0.454397437978,
		'energy': 0.0009566261852160095,
		'bytes': 569069
	},
	'aliexpress.com': {
		'co2': 1.85037985432,
		'energy': 0.0038955365354195236,
		'bytes': 2317341
	},
	'wikipedia.org': {
		'co2': 0.0403150975471,
		'energy': 8.487388957291842e-05,
		'bytes': 50489
	},
	'tmall.com': {
		'co2': 0.42784915294,
		'energy': 0.0009007350588217377,
		'bytes': 535821
	},
	'paypal.com': {
		'co2': 0.478071947815,
		'energy': 0.0010064672585576773,
		'bytes': 598718
	},
	'twitch.tv': {
		'co2': 2.91695289384,
		'energy': 0.00614095346070826,
		'bytes': 3653074
	},
	'roblox.com': {
		'co2': 1.34750113403,
		'energy': 0.0028368444927036763,
		'bytes': 1687556
	},
	'blogspot.com': {
		'co2': 1.8530367212127,
		'energy': 0.0023568663327023388,
		'bytes': 1402031
	},
	'twitter.com': {
		'co2': 0.608319680323,
		'energy': 0.0012806730112060905,
		'bytes': 761835
	},
	'ok.ru': {
		'co2': 1.61237712996,
		'energy': 0.003394478168338537,
		'bytes': 2019276
	},
	'zoom.us': {
		'co2': 2.2967899699,
		'energy': 0.004835347305051982,
		'bytes': 2876407
	},
	'taobao.com': {
		'co2': 1.22602564225,
		'energy': 0.002581106615252793,
		'bytes': 1535425
	},
	'livejasmin.com': {
		'co2': 1.71487724141,
		'energy': 0.0036102678766474126,
		'bytes': 2147643
	},
	'netflix.com': {
		'co2': 1.18740271026,
		'energy': 0.002758279535919428,
		'bytes': 1640820
	},
	'sina.com.cn': {
		'co2': 1.3176555412955,
		'energy': 0.002774010682478547,
		'bytes': 1650178
	},
	'office.com': {
		'co2': 0.351187466527,
		'energy': 0.0007393420347943902,
		'bytes': 439813
	},
	'linkedin.com': {
		'co2': 0.201481265598,
		'energy': 0.0004241710854694247,
		'bytes': 252327
	},
	'globo.com': {
		'co2': 1.29734142008,
		'energy': 0.002731245094910264,
		'bytes': 1624738
	},
	'pornhub.com': {
		'co2': 1.30983862921,
		'energy': 0.002757555008865893,
		'bytes': 1640389
	},
	'vk.com': {
		'co2': 0.81519236858,
		'energy': 0.0017161944601684809,
		'bytes': 1020914
	},
	'rakuten.com': {
		'co2': 0.832370341872,
		'energy': 0.0017523586144670843,
		'bytes': 1042427
	},
	'msn.com': {
		'co2': 1.095202995,
		'energy': 0.0023056905157864092,
		'bytes': 1371588
	},
	'yandex.ru': {
		'co2': 0.68946969416,
		'energy': 0.001451515145599842,
		'bytes': 863464
	},
	'xhamster.com': {
		'co2': 0.831870825511,
		'energy': 0.0019323960226029157,
		'bytes': 1149526
	},
	'cnn.com': {
		'co2': 4.0523384366,
		'energy': 0.008531238813884555,
		'bytes': 5074985
	},
	'pinterest.com': {
		'co2': 1.20357681869,
		'energy': 0.002533845934085548,
		'bytes': 1507311
	},
	'reddit.com': {
		'co2': 11.7396687312,
		'energy': 0.024715092065744102,
		'bytes': 14702287
	},
	'mail.ru': {
		'co2': 1.37632512324,
		'energy': 0.0028975265752524135,
		'bytes': 1723654
	}
}


const MEAN_WEBSITE_SCORE = {
	'co2': 1.36,
	'energy': 0.0028596660323476175,
	'bytes': 1701132
}

// Global variables 

var CO2_SCORE = 0;
var current_icon = 'icon1';

// Helper function to get today's date as YYYY-MM-DD
function getTodayDateString() {
	const today = new Date();
	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, '0');
	const day = String(today.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
}

// Helper function to get date string for a specific date
function getDateString(date) {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
}

// Update badge text
function compute_badge() {
	let icon_number = current_icon.substr(current_icon.length - 1);
	chrome.action.setBadgeText({ text: icon_number.toString() });
}

// Update icon based on CO2 score
function compute_icon(co2_score) {
	const grid_icon = {
		'icon1': 70,
		'icon2': 140,
		'icon3': 210,
		'icon4': 300,
		'icon5': 400,
		'icon6': 700,
		'icon7': 900,
		'icon8': 1100
	};

	if (co2_score > grid_icon[current_icon]) {
		let new_icon = 'undefined';
		const keys_grid = Object.keys(grid_icon);
		let i = 0;
		while (new_icon === 'undefined' && i < keys_grid.length) {
			if (co2_score < grid_icon[keys_grid[i]]) {
				new_icon = keys_grid[i];
			}
			i = i + 1;
		}

		if (new_icon !== 'undefined') {
			current_icon = new_icon;
			chrome.action.setIcon({ path: 'resources/browser_action_icons/co2_' + current_icon + '.ico' });
		}
	}
}

// Save CO2 score to storage with date key
function save_co2_score(co2_score) {
	const today = getTodayDateString();
	chrome.storage.sync.set({ [today]: co2_score });
	chrome.storage.sync.set({ 'last_date': today });
}

// Save website-specific CO2 data
function save_website_co2(website, co2_amount) {
	chrome.storage.sync.get(['website_data'], function(data) {
		const websiteData = data.website_data || {};
		
		// Initialize website entry if it doesn't exist
		if (!websiteData[website]) {
			websiteData[website] = {
				co2: 0,
				visits: 0,
				last_visit: getTodayDateString()
			};
		}
		
		// Update website data
		websiteData[website].co2 += co2_amount;
		websiteData[website].visits += 1;
		websiteData[website].last_visit = getTodayDateString();
		
		// Save back to storage
		chrome.storage.sync.set({ 'website_data': websiteData });
	});
}

// Get CO2 score from storage
function get_co2_score() {
	return CO2_SCORE;
}

// Get all daily scores from storage
function get_all_daily_scores(callback) {
	chrome.storage.sync.get(null, function(data) {
		const scores = {};
		const today = getTodayDateString();
		
		// Filter out non-date keys and today's score
		for (const key in data) {
			if (key !== 'last_date' && key !== 'last_day' && 
			    key !== 'website_data' &&
			    key !== 'score0' && key !== 'score1' && key !== 'score2' && 
			    key !== 'score3' && key !== 'score4' && key !== 'score5' && 
			    key !== 'score6') {
				// Check if key looks like a date (YYYY-MM-DD)
				if (/^\d{4}-\d{2}-\d{2}$/.test(key)) {
					scores[key] = data[key];
				}
			}
		}
		
		callback(scores);
	});
}

// Update CO2 score based on web request
var update_co2_score = function (details) {
	const website_keys = Object.keys(WEBSITE_SCORES);

	if ('initiator' in details) {
		let website_name = details.initiator;
		let original_website = website_name;

		for (const key in website_keys) {
			if (website_name.includes(website_keys[key])) {
				website_name = website_keys[key];
				break;
			}
		}

		let website_score = WEBSITE_SCORES[website_name] || MEAN_WEBSITE_SCORE;

		let content_length = 1;
		if (details.responseHeaders) {
			for (let i = 0; i < details.responseHeaders.length; i++) {
				if (details.responseHeaders[i].name.toLowerCase() === 'content-length') {
					content_length = parseInt(details.responseHeaders[i].value) || 1;
					break;
				}
			}
		}

		const current_score = get_co2_score();
		const co2_added = (content_length * website_score.co2) / website_score.bytes;
		CO2_SCORE = current_score + co2_added;

		// Track website-specific CO2
		save_website_co2(original_website, co2_added);

		compute_icon(CO2_SCORE);
		compute_badge();
	}
};

// Save CO2 score periodically
(function save_co2_score_loop() {
	setTimeout(function () {
		save_co2_score(CO2_SCORE);
		save_co2_score_loop();
	}, 10000);
})();

// Listen for web requests
chrome.webRequest.onHeadersReceived.addListener(
	update_co2_score, 
	{ urls: ["<all_urls>"] }, 
	["responseHeaders"]
);

// Initialize on install
chrome.runtime.onInstalled.addListener(function () {
	chrome.storage.sync.set({ last_date: getTodayDateString() });
});

// Initialize on startup
chrome.runtime.onStartup.addListener(function (){
	const today = getTodayDateString();
	
	chrome.storage.sync.get(['last_date'], function (data) {
		if (today !== data.last_date) {
			CO2_SCORE = 0;
			chrome.storage.sync.set({ last_date: today });
			compute_icon(CO2_SCORE);
			compute_badge();
		} else {
			chrome.storage.sync.get([today], function (scoreData) {
				CO2_SCORE = scoreData[today] || 0;
				compute_icon(CO2_SCORE);
				compute_badge();
			});
		}
	});
});

// Clean up old weekly score keys on startup
chrome.runtime.onStartup.addListener(function () {
	chrome.storage.sync.get(['score0', 'score1', 'score2', 'score3', 'score4', 'score5', 'score6'], function(data) {
		const keysToRemove = [];
		for (let i = 0; i < 7; i++) {
			if (data[`score${i}`] !== undefined) {
				keysToRemove.push(`score${i}`);
			}
		}
		if (keysToRemove.length > 0) {
			chrome.storage.sync.remove(keysToRemove);
		}
	});
});
