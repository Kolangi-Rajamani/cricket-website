export const teams = [
  {
    id: 'ind',
    name: 'India',
    shortName: 'IND',
    code: 'in',
    flag: 'https://flagcdn.com/w160/in.png',
    logo: 'https://flagcdn.com/w160/in.png',
    primaryColor: '#0055a5',
    captain: 'Rohit Sharma',
    coach: 'Gautam Gambhir',
    ranking: {
      test: { rank: 1, rating: 121, points: 3640 },
      odi: { rank: 1, rating: 118, points: 4250 },
      t20: { rank: 1, rating: 268, points: 15820 }
    }
  },
  {
    id: 'aus',
    name: 'Australia',
    shortName: 'AUS',
    code: 'au',
    flag: 'https://flagcdn.com/w160/au.png',
    logo: 'https://flagcdn.com/w160/au.png',
    primaryColor: '#00843D',
    captain: 'Pat Cummins',
    coach: 'Andrew McDonald',
    ranking: {
      test: { rank: 2, rating: 116, points: 3480 },
      odi: { rank: 2, rating: 113, points: 3960 },
      t20: { rank: 2, rating: 258, points: 14190 }
    }
  },
  {
    id: 'eng',
    name: 'England',
    shortName: 'ENG',
    code: 'gb-eng',
    flag: 'https://flagcdn.com/w160/gb-eng.png',
    logo: 'https://flagcdn.com/w160/gb-eng.png',
    primaryColor: '#002D62',
    captain: 'Ben Stokes (Test) / Jos Buttler (White-ball)',
    coach: 'Brendon McCullum',
    ranking: {
      test: { rank: 3, rating: 108, points: 3240 },
      odi: { rank: 4, rating: 102, points: 3468 },
      t20: { rank: 3, rating: 254, points: 13970 }
    }
  },
  {
    id: 'sa',
    name: 'South Africa',
    shortName: 'SA',
    code: 'za',
    flag: 'https://flagcdn.com/w160/za.png',
    logo: 'https://flagcdn.com/w160/za.png',
    primaryColor: '#007749',
    captain: 'Temba Bavuma',
    coach: 'Rob Walter',
    ranking: {
      test: { rank: 4, rating: 104, points: 2912 },
      odi: { rank: 3, rating: 106, points: 3604 },
      t20: { rank: 4, rating: 250, points: 12500 }
    }
  },
  {
    id: 'pak',
    name: 'Pakistan',
    shortName: 'PAK',
    code: 'pk',
    flag: 'https://flagcdn.com/w160/pk.png',
    logo: 'https://flagcdn.com/w160/pk.png',
    primaryColor: '#01411C',
    captain: 'Mohammad Rizwan',
    coach: 'Jason Gillespie',
    ranking: {
      test: { rank: 5, rating: 98, points: 2646 },
      odi: { rank: 5, rating: 101, points: 3131 },
      t20: { rank: 6, rating: 242, points: 11858 }
    }
  },
  {
    id: 'nz',
    name: 'New Zealand',
    shortName: 'NZ',
    code: 'nz',
    flag: 'https://flagcdn.com/w160/nz.png',
    logo: 'https://flagcdn.com/w160/nz.png',
    primaryColor: '#1a1a1a',
    captain: 'Mitchell Santner',
    coach: 'Gary Stead',
    ranking: {
      test: { rank: 6, rating: 96, points: 2496 },
      odi: { rank: 6, rating: 98, points: 2940 },
      t20: { rank: 5, rating: 246, points: 12054 }
    }
  },
  {
    id: 'afg',
    name: 'Afghanistan',
    shortName: 'AFG',
    code: 'af',
    flag: 'https://flagcdn.com/w160/af.png',
    logo: 'https://flagcdn.com/w160/af.png',
    primaryColor: '#0052cc',
    captain: 'Rashid Khan',
    coach: 'Jonathan Trott',
    ranking: {
      test: { rank: 9, rating: 68, points: 1360 },
      odi: { rank: 8, rating: 89, points: 2403 },
      t20: { rank: 7, rating: 235, points: 10810 }
    }
  },
  {
    id: 'sl',
    name: 'Sri Lanka',
    shortName: 'SL',
    code: 'lk',
    flag: 'https://flagcdn.com/w160/lk.png',
    logo: 'https://flagcdn.com/w160/lk.png',
    primaryColor: '#0038a8',
    captain: 'Charith Asalanka',
    coach: 'Sanath Jayasuriya',
    ranking: {
      test: { rank: 7, rating: 88, points: 2200 },
      odi: { rank: 7, rating: 93, points: 2697 },
      t20: { rank: 8, rating: 231, points: 10395 }
    }
  }
];

const playerStats = ({ testMatches = 0, testRuns = 0, testAvg = 0, testHighest = '0', testWickets = 0, testBest = '0/0',
  odiMatches = 0, odiRuns = 0, odiAvg = 0, odiHighest = '0', odiWickets = 0, odiBest = '0/0',
  t20Matches = 0, t20Runs = 0, t20Avg = 0, t20Highest = '0', t20Wickets = 0, t20Best = '0/0',
  testInnings = testMatches, odiInnings = odiMatches, t20Innings = t20Matches,
  testSr = 0, odiSr = 0, t20Sr = 0, testFifties = 0, odiFifties = 0, t20Fifties = 0,
  testCenturies = 0, odiCenturies = 0, t20Centuries = 0, testEconomy = 0, odiEconomy = 0, t20Economy = 0
} = {}) => ({
  test: { matches: testMatches, innings: testInnings, runs: testRuns, highest: testHighest, avg: testAvg, sr: testSr, centuries: testCenturies, fifties: testFifties, wickets: testWickets, bestBowling: testBest, economy: testEconomy },
  odi: { matches: odiMatches, innings: odiInnings, runs: odiRuns, highest: odiHighest, avg: odiAvg, sr: odiSr, centuries: odiCenturies, fifties: odiFifties, wickets: odiWickets, bestBowling: odiBest, economy: odiEconomy },
  t20: { matches: t20Matches, innings: t20Innings, runs: t20Runs, highest: t20Highest, avg: t20Avg, sr: t20Sr, centuries: t20Centuries, fifties: t20Fifties, wickets: t20Wickets, bestBowling: t20Best, economy: t20Economy }
});

const expandedPlayerProfiles = [
  {
    id: 'yashasvi-jaiswal', name: 'Yashasvi Jaiswal', fullName: 'Yashasvi Bhupendra Kumar Jaiswal', country: 'India', countryCode: 'in', countryFlag: 'https://flagcdn.com/w160/in.png',
    image: '/images/players/yashasvi-jaiswal.jpg', role: 'Batter', battingStyle: 'Left Handed Bat', bowlingStyle: 'Right-arm legbreak', jerseyNumber: 64,
    born: 'Dec 28, 2001', birthPlace: 'Suriyawan, Uttar Pradesh', bio: 'Explosive left-handed opener who has quickly established himself across Test and T20 cricket.',
    iccRank: { testBatting: 6, t20Batting: 18 }, stats: playerStats({ testMatches: 19, testRuns: 1798, testAvg: 52.9, testHighest: '214*', odiMatches: 1, odiRuns: 15, odiHighest: '15', t20Matches: 21, t20Runs: 721, t20Avg: 36.1, t20Highest: '100', t20Sr: 164.6 })
  },
  {
    id: 'josh-hazlewood', name: 'Josh Hazlewood', fullName: 'Joshua Reginald Hazlewood', country: 'Australia', countryCode: 'au', countryFlag: 'https://flagcdn.com/w160/au.png',
    image: '/images/players/josh-hazlewood.jpg', role: 'Fast Bowler', battingStyle: 'Left Handed Bat', bowlingStyle: 'Right-arm fast-medium', jerseyNumber: 38,
    born: 'Jan 08, 1991', birthPlace: 'Tamworth, New South Wales', bio: 'Metronomic Australian pace bowler renowned for accuracy and relentless Test-match pressure.',
    iccRank: { testBowling: 2, odiBowling: 7, t20Bowling: 12 }, stats: playerStats({ testMatches: 73, testInnings: 136, testRuns: 198, testWickets: 279, testBest: '6/67', testEconomy: 2.7, odiMatches: 94, odiInnings: 93, odiWickets: 138, odiBest: '6/52', odiEconomy: 4.9, t20Matches: 55, t20Innings: 54, t20Wickets: 68, t20Best: '4/12', t20Economy: 7.8 })
  },
  {
    id: 'harry-brook', name: 'Harry Brook', fullName: 'Harry Cherrington Brook', country: 'England', countryCode: 'gb-eng', countryFlag: 'https://flagcdn.com/w160/gb-eng.png',
    image: '/images/players/harry-brook.jpg', role: 'Batter', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm medium', jerseyNumber: 88,
    born: 'Feb 22, 1999', birthPlace: 'Keighley, Yorkshire', bio: 'Dynamic England middle-order batter known for fearless stroke play and rapid scoring.',
    iccRank: { testBatting: 3, odiBatting: 25, t20Batting: 20 }, stats: playerStats({ testMatches: 26, testRuns: 2233, testAvg: 55.8, testHighest: '186', testSr: 91.0, testCenturies: 5, odiMatches: 27, odiRuns: 919, odiAvg: 39.9, odiHighest: '110', odiSr: 99.0, odiCenturies: 2, t20Matches: 44, t20Runs: 1221, t20Avg: 34.9, t20Highest: '81', t20Sr: 150.0 })
  },
  {
    id: 'jofra-archer', name: 'Jofra Archer', fullName: 'Jofra Chioke Archer', country: 'England', countryCode: 'gb-eng', countryFlag: 'https://flagcdn.com/w160/gb-eng.png',
    image: '/images/players/jofra-archer.jpg', role: 'Fast Bowler', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm fast', jerseyNumber: 22,
    born: 'Apr 01, 1995', birthPlace: 'Bridgetown, Barbados', bio: 'Express England quick with a lethal bouncer and pinpoint yorker.',
    iccRank: { testBowling: 35, odiBowling: 24, t20Bowling: 26 }, stats: playerStats({ testMatches: 13, testWickets: 42, testBest: '6/45', testEconomy: 3.0, odiMatches: 24, odiWickets: 42, odiBest: '6/45', odiEconomy: 5.1, t20Matches: 27, t20Wickets: 31, t20Best: '3/20', t20Economy: 8.0 })
  },
  {
    id: 'temba-bavuma', name: 'Temba Bavuma', fullName: 'Temba Bavuma', country: 'South Africa', countryCode: 'za', countryFlag: 'https://flagcdn.com/w160/za.png',
    image: '/images/players/temba-bavuma.jpg', role: 'Batter', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm medium', jerseyNumber: 14,
    born: 'May 17, 1990', birthPlace: 'Cape Town, South Africa', bio: 'Technically assured South African captain and ODI World Cup-winning leader.',
    iccRank: { testBatting: 27, odiBatting: 31 }, stats: playerStats({ testMatches: 61, testRuns: 3276, testAvg: 36.8, testHighest: '172', odiMatches: 43, odiRuns: 1379, odiAvg: 37.3, odiHighest: '144', t20Matches: 36, t20Runs: 670, t20Avg: 25.7, t20Highest: '72' })
  },
  {
    id: 'quinton-de-kock', name: 'Quinton de Kock', fullName: 'Quinton de Kock', country: 'South Africa', countryCode: 'za', countryFlag: 'https://flagcdn.com/w160/za.png',
    image: '/images/players/quinton-de-kock.jpg', role: 'Wicketkeeper Batter', battingStyle: 'Left Handed Bat', bowlingStyle: 'None', jerseyNumber: 12,
    born: 'Dec 17, 1992', birthPlace: 'Johannesburg, South Africa', bio: 'Explosive wicketkeeper-opener and one of the modern white-ball game\'s most destructive left-handers.',
    iccRank: { testBatting: 49, odiBatting: 9, t20Batting: 16 }, stats: playerStats({ testMatches: 54, testRuns: 3300, testAvg: 38.8, testHighest: '141*', odiMatches: 158, odiRuns: 6770, odiAvg: 45.1, odiHighest: '178', odiCenturies: 21, t20Matches: 92, t20Runs: 2584, t20Avg: 31.1, t20Highest: '100', t20Sr: 138.3 })
  },
  {
    id: 'aiden-markram', name: 'Aiden Markram', fullName: 'Aiden Kyle Markram', country: 'South Africa', countryCode: 'za', countryFlag: 'https://flagcdn.com/w160/za.png',
    image: '/images/players/aiden-markram.jpg', role: 'Batter', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm offbreak', jerseyNumber: 4,
    born: 'Oct 04, 1994', birthPlace: 'Centurion, South Africa', bio: 'Elegant top-order batter and T20 captain who led South Africa to the 2025 WTC title.',
    iccRank: { testBatting: 21, odiBatting: 17, t20Batting: 11 }, stats: playerStats({ testMatches: 44, testRuns: 2928, testAvg: 36.1, testHighest: '152', odiMatches: 77, odiRuns: 2827, odiAvg: 38.7, odiHighest: '175', t20Matches: 68, t20Runs: 1782, t20Avg: 29.2, t20Highest: '86', t20Sr: 138.6 })
  },
  {
    id: 'fakhar-zaman', name: 'Fakhar Zaman', fullName: 'Fakhar Zaman', country: 'Pakistan', countryCode: 'pk', countryFlag: 'https://flagcdn.com/w160/pk.png',
    image: '/images/players/fakhar-zaman.jpg', role: 'Batter', battingStyle: 'Left Handed Bat', bowlingStyle: 'Slow left-arm orthodox', jerseyNumber: 39,
    born: 'Apr 10, 1990', birthPlace: 'Mardan, Pakistan', bio: 'Attacking Pakistan opener and the first Pakistani batter to score an ODI double century.',
    iccRank: { odiBatting: 19, t20Batting: 64 }, stats: playerStats({ testMatches: 3, testRuns: 192, testAvg: 32.0, testHighest: '94', odiMatches: 85, odiRuns: 3657, odiAvg: 46.3, odiHighest: '210*', odiCenturies: 11, t20Matches: 82, t20Runs: 1843, t20Avg: 24.9, t20Highest: '91', t20Sr: 134.1 })
  },
  {
    id: 'naseem-shah', name: 'Naseem Shah', fullName: 'Naseem Shah', country: 'Pakistan', countryCode: 'pk', countryFlag: 'https://flagcdn.com/w160/pk.png',
    image: '/images/players/naseem-shah.jpg', role: 'Fast Bowler', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm fast', jerseyNumber: 71,
    born: 'Feb 15, 2003', birthPlace: 'Lower Dir, Pakistan', bio: 'Young Pakistan fast bowler whose outswing and steep bounce make him especially effective with the new ball.',
    iccRank: { testBowling: 48, odiBowling: 38, t20Bowling: 42 }, stats: playerStats({ testMatches: 17, testWickets: 51, testBest: '5/33', testEconomy: 3.0, odiMatches: 17, odiWickets: 32, odiBest: '5/33', odiEconomy: 5.7, t20Matches: 30, t20Wickets: 34, t20Best: '3/20', t20Economy: 8.2 })
  },
  {
    id: 'tim-southee', name: 'Tim Southee', fullName: 'Timothy Grant Southee', country: 'New Zealand', countryCode: 'nz', countryFlag: 'https://flagcdn.com/w160/nz.png',
    image: '/images/players/tim-southee.jpg', role: 'Fast Bowler', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm fast-medium', jerseyNumber: 38,
    born: 'Dec 11, 1988', birthPlace: 'Whangarei, New Zealand', bio: 'Veteran New Zealand swing bowler and prolific wicket-taker with more than 700 international wickets.',
    iccRank: { testBowling: 30, odiBowling: 52, t20Bowling: 40 }, stats: playerStats({ testMatches: 107, testWickets: 391, testBest: '7/64', testEconomy: 3.1, odiMatches: 161, odiWickets: 221, odiBest: '7/33', odiEconomy: 5.7, t20Matches: 126, t20Wickets: 164, t20Best: '5/18', t20Economy: 8.1 })
  },
  {
    id: 'rachin-ravindra', name: 'Rachin Ravindra', fullName: 'Rachin Ravindra', country: 'New Zealand', countryCode: 'nz', countryFlag: 'https://flagcdn.com/w160/nz.png',
    image: '/images/players/rachin-ravindra.jpg', role: 'All-Rounder', battingStyle: 'Left Handed Bat', bowlingStyle: 'Slow left-arm orthodox', jerseyNumber: 8,
    born: 'Nov 18, 1999', birthPlace: 'Wellington, New Zealand', bio: 'Left-hand batter and spin all-rounder who starred for New Zealand at the 2023 ODI World Cup.',
    iccRank: { testBatting: 32, odiBatting: 12, t20Batting: 46 }, stats: playerStats({ testMatches: 13, testRuns: 816, testAvg: 38.9, testHighest: '134', odiMatches: 29, odiRuns: 1207, odiAvg: 46.4, odiHighest: '123*', odiCenturies: 5, t20Matches: 38, t20Runs: 477, t20Avg: 16.5, t20Highest: '68' })
  },
  {
    id: 'mohammad-nabi', name: 'Mohammad Nabi', fullName: 'Mohammad Nabi Eisakhil', country: 'Afghanistan', countryCode: 'af', countryFlag: 'https://flagcdn.com/w160/af.png',
    image: '/images/players/mohammad-nabi.jpg', role: 'All-Rounder', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm offbreak', jerseyNumber: 7,
    born: 'Jan 01, 1985', birthPlace: 'Logar, Afghanistan', bio: 'Afghanistan veteran, all-format all-rounder and a central figure in the growth of Afghan cricket.',
    iccRank: { odiBowling: 23, t20Bowling: 31 }, stats: playerStats({ testMatches: 3, testRuns: 33, testWickets: 8, testBest: '3/56', odiMatches: 156, odiRuns: 3606, odiAvg: 27.7, odiHighest: '136', odiWickets: 171, odiBest: '5/17', odiEconomy: 4.4, t20Matches: 138, t20Runs: 2230, t20Avg: 21.9, t20Highest: '89', t20Wickets: 109, t20Best: '4/10', t20Economy: 7.0 })
  },
  {
    id: 'fazalhaq-farooqi', name: 'Fazalhaq Farooqi', fullName: 'Fazalhaq Farooqi', country: 'Afghanistan', countryCode: 'af', countryFlag: 'https://flagcdn.com/w160/af.png',
    image: '/images/players/fazalhaq-farooqi.jpg', role: 'Fast Bowler', battingStyle: 'Right Handed Bat', bowlingStyle: 'Left-arm fast-medium', jerseyNumber: 5,
    born: 'Sep 22, 2000', birthPlace: 'Baghlan, Afghanistan', bio: 'Left-arm Afghanistan new-ball bowler known for dangerous swing in the powerplay.',
    iccRank: { odiBowling: 35, t20Bowling: 12 }, stats: playerStats({ odiMatches: 23, odiWickets: 37, odiBest: '4/34', odiEconomy: 5.4, t20Matches: 43, t20Wickets: 56, t20Best: '5/9', t20Economy: 7.1 })
  },
  {
    id: 'kusal-mendis', name: 'Kusal Mendis', fullName: 'Balapuwaduge Kusal Gimhan Mendis', country: 'Sri Lanka', countryCode: 'lk', countryFlag: 'https://flagcdn.com/w160/lk.png',
    image: '/images/players/kusal-mendis.jpg', role: 'Wicketkeeper Batter', battingStyle: 'Right Handed Bat', bowlingStyle: 'None', jerseyNumber: 2,
    born: 'Feb 02, 1995', birthPlace: 'Moratuwa, Sri Lanka', bio: 'Prolific Sri Lankan top-order batter and wicketkeeper with match-defining ODI and Test centuries.',
    iccRank: { testBatting: 28, odiBatting: 18, t20Batting: 38 }, stats: playerStats({ testMatches: 68, testRuns: 4535, testAvg: 36.9, testHighest: '195', odiMatches: 137, odiRuns: 4219, odiAvg: 33.2, odiHighest: '143', t20Matches: 70, t20Runs: 1764, t20Avg: 27.6, t20Highest: '86', t20Sr: 137.2 })
  },
  {
    id: 'angelo-mathews', name: 'Angelo Mathews', fullName: 'Angelo Davis Mathews', country: 'Sri Lanka', countryCode: 'lk', countryFlag: 'https://flagcdn.com/w160/lk.png',
    image: '/images/players/angelo-mathews.jpg', role: 'All-Rounder', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm medium', jerseyNumber: 69,
    born: 'Jun 02, 1987', birthPlace: 'Colombo, Sri Lanka', bio: 'Veteran Sri Lanka all-rounder and former captain with outstanding Test and ODI records.',
    iccRank: { testBatting: 40, odiBatting: 65 }, stats: playerStats({ testMatches: 116, testRuns: 8169, testAvg: 44.6, testHighest: '200*', testCenturies: 16, testWickets: 33, odiMatches: 218, odiRuns: 5916, odiAvg: 41.1, odiHighest: '139*', odiCenturies: 3, odiWickets: 122, odiBest: '6/20', t20Matches: 78, t20Runs: 1144, t20Avg: 25.0, t20Highest: '81', t20Wickets: 38 })
  },
  {
    id: 'dimuth-karunaratne', name: 'Dimuth Karunaratne', fullName: 'Frank Dimuth Madushanka Karunaratne', country: 'Sri Lanka', countryCode: 'lk', countryFlag: 'https://flagcdn.com/w160/lk.png',
    image: '/images/players/dimuth-karunaratne.jpg', role: 'Batter', battingStyle: 'Left Handed Bat', bowlingStyle: 'Right-arm medium', jerseyNumber: 14,
    born: 'Apr 21, 1988', birthPlace: 'Colombo, Sri Lanka', bio: 'Long-serving Sri Lanka Test opener and former captain known for patience and technical discipline.',
    iccRank: { testBatting: 38 }, stats: playerStats({ testMatches: 96, testRuns: 6777, testAvg: 39.8, testHighest: '244', testCenturies: 16, odiMatches: 50, odiRuns: 1387, odiAvg: 29.5, odiHighest: '133', t20Matches: 1, t20Runs: 2, t20Highest: '2' })
  },
  {
    id: 'dinesh-chandimal', name: 'Dinesh Chandimal', fullName: 'Lokuge Dinesh Chandimal', country: 'Sri Lanka', countryCode: 'lk', countryFlag: 'https://flagcdn.com/w160/lk.png',
    image: '/images/players/dinesh-chandimal.jpg', role: 'Wicketkeeper Batter', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm offbreak', jerseyNumber: 56,
    born: 'Nov 18, 1989', birthPlace: 'Balapitiya, Sri Lanka', bio: 'Experienced Sri Lanka wicketkeeper-batter with a strong Test middle-order record.',
    iccRank: { testBatting: 34, odiBatting: 74 }, stats: playerStats({ testMatches: 82, testRuns: 5203, testAvg: 42.3, testHighest: '206', testCenturies: 14, odiMatches: 157, odiRuns: 3771, odiAvg: 32.2, odiHighest: '111', odiCenturies: 4, t20Matches: 68, t20Runs: 1062, t20Avg: 20.0, t20Highest: '66*' })
  },
  {
    id: 'martin-guptill', name: 'Martin Guptill', fullName: 'Martin James Guptill', country: 'New Zealand', countryCode: 'nz', countryFlag: 'https://flagcdn.com/w160/nz.png',
    image: '/images/players/martin-guptill.jpg', role: 'Batter', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm offbreak', jerseyNumber: 31,
    born: 'Sep 30, 1986', birthPlace: 'Auckland, New Zealand', bio: 'Former New Zealand opening batter and one of the most prolific ODI run-scorers in the country\'s history.',
    iccRank: { odiBatting: 48, t20Batting: 52 }, stats: playerStats({ testMatches: 47, testRuns: 2586, testAvg: 29.1, testHighest: '189', odiMatches: 198, odiRuns: 7633, odiAvg: 42.4, odiHighest: '237*', odiCenturies: 18, t20Matches: 122, t20Runs: 3531, t20Avg: 31.8, t20Highest: '105', t20Sr: 135.7 })
  },
  {
    id: 'lasith-malinga', name: 'Lasith Malinga', fullName: 'Separamadu Lasith Malinga', country: 'Sri Lanka', countryCode: 'lk', countryFlag: 'https://flagcdn.com/w160/lk.png',
    image: '/images/players/lasith-malinga.jpg', role: 'Fast Bowler', battingStyle: 'Right Handed Bat', bowlingStyle: 'Right-arm fast', jerseyNumber: 99,
    born: 'Aug 28, 1983', birthPlace: 'Galle, Southern Province', bio: 'Sri Lanka legend famous for a unique slingy action, toe-crushing yorkers and memorable T20 spells.',
    iccRank: { odiBowling: 55, t20Bowling: 58 }, stats: playerStats({ testMatches: 30, testWickets: 101, testBest: '5/50', testEconomy: 3.4, odiMatches: 226, odiWickets: 338, odiBest: '6/38', odiEconomy: 5.4, t20Matches: 84, t20Wickets: 107, t20Best: '5/6', t20Economy: 7.1 })
  }
];

export const players = [
  {
    id: 'virat-kohli',
    name: 'Virat Kohli',
    fullName: 'Virat Kohli',
    country: 'India',
    countryCode: 'in',
    countryFlag: 'https://flagcdn.com/w160/in.png',
    image: '/images/players/virat-kohli.jpg',
    role: 'Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm medium',
    jerseyNumber: 18,
    born: 'Nov 05, 1988 (Age 36)',
    age: 36,
    birthPlace: 'Delhi, India',
    bio: 'Widely recognized as one of the greatest all-format batsmen in cricket history. Kohli is the leading run-scorer in T20 World Cups and has recorded 50 ODI centuries, the most ever by any batter.',
    iccRank: { testBatting: 5, odiBatting: 3, t20Batting: 12 },
    stats: {
      test: { matches: 118, innings: 200, runs: 9040, highest: '254*', avg: 48.9, sr: 55.6, centuries: 29, fifties: 31, wickets: 0, bestBowling: '0/0', economy: 2.8 },
      odi: { matches: 295, innings: 283, runs: 13906, highest: '183', avg: 58.2, sr: 93.5, centuries: 50, fifties: 72, wickets: 5, bestBowling: '1/15', economy: 5.2 },
      t20: { matches: 125, innings: 117, runs: 4188, highest: '122*', avg: 48.7, sr: 137.0, centuries: 1, fifties: 38, wickets: 4, bestBowling: '1/13', economy: 8.1 }
    }
  },
  {
    id: 'rohit-sharma',
    name: 'Rohit Sharma',
    fullName: 'Rohit Gurunath Sharma',
    country: 'India',
    countryCode: 'in',
    countryFlag: 'https://flagcdn.com/w160/in.png',
    image: '/images/players/rohit-sharma.jpg',
    role: 'Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm offbreak',
    jerseyNumber: 45,
    born: 'Apr 30, 1987 (Age 37)',
    age: 37,
    birthPlace: 'Nagpur, Maharashtra',
    bio: 'India captain and one of the cleanest strikers in modern cricket. Holder of the world record for highest ODI score (264) and 5 centuries in a single World Cup.',
    iccRank: { testBatting: 7, odiBatting: 2, t20Batting: 10 },
    stats: {
      test: { matches: 64, innings: 111, runs: 4279, highest: '212', avg: 42.4, sr: 56.4, centuries: 12, fifties: 18, wickets: 2, bestBowling: '1/26', economy: 3.1 },
      odi: { matches: 265, innings: 257, runs: 10866, highest: '264', avg: 49.2, sr: 92.4, centuries: 31, fifties: 57, wickets: 9, bestBowling: '2/27', economy: 5.1 },
      t20: { matches: 159, innings: 151, runs: 4231, highest: '121*', avg: 32.1, sr: 140.9, centuries: 5, fifties: 32, wickets: 1, bestBowling: '1/22', economy: 8.3 }
    }
  },
  {
    id: 'jasprit-bumrah',
    name: 'Jasprit Bumrah',
    fullName: 'Jasprit Jasbirsingh Bumrah',
    country: 'India',
    countryCode: 'in',
    countryFlag: 'https://flagcdn.com/w160/in.png',
    image: '/images/players/jasprit-bumrah.jpg',
    role: 'Fast Bowler',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm fast',
    jerseyNumber: 93,
    born: 'Dec 06, 1993 (Age 31)',
    age: 31,
    birthPlace: 'Ahmedabad, Gujarat',
    bio: 'Unorthodox action, lethal yorkers, blistering pace, and master of reverse swing. The undisputed premier all-format fast bowler in world cricket today.',
    iccRank: { testBowling: 1, odiBowling: 2, t20Bowling: 2 },
    stats: {
      test: { matches: 40, innings: 78, runs: 285, highest: '34*', avg: 7.3, sr: 42.1, centuries: 0, fifties: 0, wickets: 173, bestBowling: '6/27', economy: 2.7 },
      odi: { matches: 89, innings: 88, runs: 122, highest: '16', avg: 6.1, sr: 55.0, centuries: 0, fifties: 0, wickets: 149, bestBowling: '6/19', economy: 4.6 },
      t20: { matches: 70, innings: 69, runs: 30, highest: '7*', avg: 4.2, sr: 65.0, centuries: 0, fifties: 0, wickets: 89, bestBowling: '3/7', economy: 6.27 }
    }
  },
  {
    id: 'hardik-pandya',
    name: 'Hardik Pandya',
    fullName: 'Hardik Himanshu Pandya',
    country: 'India',
    countryCode: 'in',
    countryFlag: 'https://flagcdn.com/w160/in.png',
    image: '/images/players/hardik-pandya.jpg',
    role: 'All-Rounder',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm fast-medium',
    jerseyNumber: 33,
    born: 'Oct 11, 1993 (Age 31)',
    age: 31,
    birthPlace: 'Choryasi, Gujarat',
    bio: 'Dynamic seam-bowling all-rounder who can hit colossal sixes at the death and bowl crucial middle-over spells with deceptive bouncers.',
    iccRank: { odiBatting: 45, t20Batting: 25 },
    stats: {
      test: { matches: 11, innings: 18, runs: 532, highest: '108', avg: 31.3, sr: 73.9, centuries: 1, fifties: 4, wickets: 17, bestBowling: '5/28', economy: 3.4 },
      odi: { matches: 86, innings: 61, runs: 1769, highest: '92*', avg: 34.0, sr: 110.4, centuries: 0, fifties: 11, wickets: 84, bestBowling: '4/24', economy: 5.5 },
      t20: { matches: 104, innings: 82, runs: 1641, highest: '71*', avg: 27.8, sr: 141.2, centuries: 0, fifties: 4, wickets: 87, bestBowling: '4/16', economy: 8.1 }
    }
  },
  {
    id: 'pat-cummins',
    name: 'Pat Cummins',
    fullName: 'Patrick James Cummins',
    country: 'Australia',
    countryCode: 'au',
    countryFlag: 'https://flagcdn.com/w160/au.png',
    image: '/images/players/pat-cummins.jpg',
    role: 'Fast Bowler',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm fast',
    jerseyNumber: 30,
    born: 'May 08, 1993 (Age 31)',
    age: 31,
    birthPlace: 'Westmead, Sydney',
    bio: 'ICC World Cup and World Test Championship winning captain. Relentless fast bowler with stamina, accuracy, and ice-cold leadership composure under pressure.',
    iccRank: { testBowling: 3, odiBowling: 8 },
    stats: {
      test: { matches: 62, innings: 117, runs: 1320, highest: '64*', avg: 16.5, sr: 45.2, centuries: 0, fifties: 3, wickets: 269, bestBowling: '6/23', economy: 2.76 },
      odi: { matches: 88, innings: 58, runs: 472, highest: '36', avg: 12.4, sr: 74.2, centuries: 0, fifties: 0, wickets: 141, bestBowling: '5/70', economy: 5.2 },
      t20: { matches: 52, innings: 23, runs: 152, highest: '28', avg: 10.1, sr: 128.8, centuries: 0, fifties: 0, wickets: 66, bestBowling: '3/15', economy: 7.4 }
    }
  },
  {
    id: 'travis-head',
    name: 'Travis Head',
    fullName: 'Travis Michael Head',
    country: 'Australia',
    countryCode: 'au',
    countryFlag: 'https://flagcdn.com/w160/au.png',
    image: '/images/players/travis-head.jpg',
    role: 'Batter',
    battingStyle: 'Left Handed Bat',
    bowlingStyle: 'Right-arm offbreak',
    jerseyNumber: 62,
    born: 'Dec 29, 1993 (Age 31)',
    age: 31,
    birthPlace: 'Adelaide, South Australia',
    bio: 'The ultimate big-match match-winner. Century in WTC Final 2023, century in ODI World Cup Final 2023, and known for ferocious power hitting in the powerplay overs.',
    iccRank: { testBatting: 10, odiBatting: 9, t20Batting: 1 },
    stats: {
      test: { matches: 49, innings: 81, runs: 3173, highest: '175', avg: 41.8, sr: 64.8, centuries: 7, fifties: 16, wickets: 14, bestBowling: '4/10', economy: 3.5 },
      odi: { matches: 65, innings: 62, runs: 2603, highest: '154*', avg: 44.1, sr: 106.8, centuries: 6, fifties: 16, wickets: 18, bestBowling: '2/22', economy: 5.6 },
      t20: { matches: 38, innings: 37, runs: 1110, highest: '91', avg: 34.7, sr: 159.2, centuries: 0, fifties: 5, wickets: 1, bestBowling: '1/12', economy: 8.8 }
    }
  },
  {
    id: 'steve-smith',
    name: 'Steve Smith',
    fullName: 'Steven Peter Devereux Smith',
    country: 'Australia',
    countryCode: 'au',
    countryFlag: 'https://flagcdn.com/w160/au.png',
    image: '/images/players/steve-smith.jpg',
    role: 'Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm legbreak',
    jerseyNumber: 49,
    born: 'Jun 02, 1989 (Age 35)',
    age: 35,
    birthPlace: 'Sydney, New South Wales',
    bio: 'Regarded as modern Test cricket’s most eccentric and prolific run-machine with an average over 56 and 32 Test centuries.',
    iccRank: { testBatting: 4, odiBatting: 15 },
    stats: {
      test: { matches: 109, innings: 195, runs: 9685, highest: '239', avg: 56.9, sr: 53.8, centuries: 32, fifties: 41, wickets: 19, bestBowling: '3/18', economy: 3.6 },
      odi: { matches: 158, innings: 142, runs: 5446, highest: '164', avg: 43.9, sr: 87.2, centuries: 12, fifties: 33, wickets: 28, bestBowling: '3/16', economy: 5.4 },
      t20: { matches: 67, innings: 55, runs: 1094, highest: '90', avg: 25.4, sr: 125.2, centuries: 0, fifties: 5, wickets: 17, bestBowling: '3/20', economy: 7.9 }
    }
  },
  {
    id: 'babar-azam',
    name: 'Babar Azam',
    fullName: 'Mohammad Babar Azam',
    country: 'Pakistan',
    countryCode: 'pk',
    countryFlag: 'https://flagcdn.com/w160/pk.png',
    image: '/images/players/babar-azam.jpg',
    role: 'Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm offbreak',
    jerseyNumber: 56,
    born: 'Oct 15, 1994 (Age 30)',
    age: 30,
    birthPlace: 'Lahore, Punjab',
    bio: 'Graceful stroke maker known for his textbook cover drive and consistent scoring record across all three formats for Pakistan.',
    iccRank: { testBatting: 11, odiBatting: 1, t20Batting: 4 },
    stats: {
      test: { matches: 55, innings: 100, runs: 3998, highest: '196', avg: 44.4, sr: 55.1, centuries: 9, fifties: 26, wickets: 2, bestBowling: '1/1', economy: 3.8 },
      odi: { matches: 117, innings: 114, runs: 5729, highest: '158', avg: 56.7, sr: 88.8, centuries: 19, fifties: 32, wickets: 0, bestBowling: '0/0', economy: 6.0 },
      t20: { matches: 123, innings: 116, runs: 4145, highest: '122', avg: 41.0, sr: 129.1, centuries: 3, fifties: 36, wickets: 0, bestBowling: '0/0', economy: 7.5 }
    }
  },
  {
    id: 'ben-stokes',
    name: 'Ben Stokes',
    fullName: 'Benjamin Andrew Stokes',
    country: 'England',
    countryCode: 'gb-eng',
    countryFlag: 'https://flagcdn.com/w160/gb-eng.png',
    image: '/images/players/ben-stokes.jpg',
    role: 'All-Rounder',
    battingStyle: 'Left Handed Bat',
    bowlingStyle: 'Right-arm fast-medium',
    jerseyNumber: 55,
    born: 'Jun 04, 1991 (Age 33)',
    age: 33,
    birthPlace: 'Christchurch, New Zealand',
    bio: 'England Test captain and generational match winner. Architect of the 2019 World Cup Final and Headingley Ashes miraculous chases.',
    iccRank: { testBatting: 20 },
    stats: {
      test: { matches: 105, innings: 190, runs: 6508, highest: '258', avg: 35.8, sr: 59.2, centuries: 13, fifties: 31, wickets: 203, bestBowling: '6/22', economy: 3.3 },
      odi: { matches: 114, innings: 95, runs: 3159, highest: '182', avg: 38.9, sr: 96.4, centuries: 4, fifties: 22, wickets: 74, bestBowling: '5/61', economy: 6.0 },
      t20: { matches: 43, innings: 36, runs: 585, highest: '52*', avg: 21.7, sr: 128.0, centuries: 0, fifties: 1, wickets: 26, bestBowling: '3/26', economy: 8.4 }
    }
  },
  {
    id: 'jos-buttler',
    name: 'Jos Buttler',
    fullName: 'Joseph Charles Buttler',
    country: 'England',
    countryCode: 'gb-eng',
    countryFlag: 'https://flagcdn.com/w160/gb-eng.png',
    image: '/images/players/jos-buttler.jpg',
    role: 'Wicketkeeper Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'None',
    jerseyNumber: 63,
    born: 'Sep 08, 1990 (Age 34)',
    age: 34,
    birthPlace: 'Taunton, Somerset',
    bio: 'England’s T20 World Cup winning captain, destructive 360-degree batter capable of hitting boundaries anywhere on the ground.',
    iccRank: { t20Batting: 7, odiBatting: 14 },
    stats: {
      test: { matches: 57, innings: 100, runs: 2907, highest: '152', avg: 31.9, sr: 54.2, centuries: 2, fifties: 18, wickets: 0, bestBowling: '0/0', economy: 0 },
      odi: { matches: 181, innings: 154, runs: 5022, highest: '162*', avg: 39.5, sr: 117.1, centuries: 11, fifties: 26, wickets: 0, bestBowling: '0/0', economy: 0 },
      t20: { matches: 124, innings: 114, runs: 3264, highest: '101*', avg: 35.5, sr: 146.3, centuries: 1, fifties: 24, wickets: 0, bestBowling: '0/0', economy: 0 }
    }
  },
  {
    id: 'heinrich-klaasen',
    name: 'Heinrich Klaasen',
    fullName: 'Heinrich Klaasen',
    country: 'South Africa',
    countryCode: 'za',
    countryFlag: 'https://flagcdn.com/w160/za.png',
    image: '/images/players/heinrich-klaasen.jpg',
    role: 'Wicketkeeper Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm offbreak',
    jerseyNumber: 45,
    born: 'Jul 30, 1991 (Age 33)',
    age: 33,
    birthPlace: 'Pretoria, South Africa',
    bio: 'Widely feared as the cleanest hitter of spin bowling in the world, with superhuman striking power in the middle and death overs.',
    iccRank: { odiBatting: 8, t20Batting: 5 },
    stats: {
      test: { matches: 4, innings: 8, runs: 104, highest: '35', avg: 13.0, sr: 45.0, centuries: 0, fifties: 0, wickets: 0, bestBowling: '0/0', economy: 0 },
      odi: { matches: 54, innings: 50, runs: 1716, highest: '174', avg: 43.0, sr: 115.3, centuries: 4, fifties: 6, wickets: 0, bestBowling: '0/0', economy: 0 },
      t20: { matches: 52, innings: 47, runs: 912, highest: '69', avg: 24.0, sr: 143.6, centuries: 0, fifties: 5, wickets: 0, bestBowling: '0/0', economy: 0 }
    }
  },
  {
    id: 'rashid-khan',
    name: 'Rashid Khan',
    fullName: 'Rashid Khan Arman',
    country: 'Afghanistan',
    countryCode: 'af',
    countryFlag: 'https://flagcdn.com/w160/af.png',
    image: '/images/players/rashid-khan.jpg',
    role: 'Spin Bowler',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm legbreak googly',
    jerseyNumber: 19,
    born: 'Sep 20, 1998 (Age 26)',
    age: 26,
    birthPlace: 'Nangarhar, Afghanistan',
    bio: 'Global T20 sensation and Afghanistan icon. Possesses a devastating quick arm-speed googly that bamboozles world-class batters.',
    iccRank: { t20Bowling: 1, odiBowling: 4 },
    stats: {
      test: { matches: 5, innings: 9, runs: 106, highest: '51', avg: 13.2, sr: 64.0, centuries: 0, fifties: 1, wickets: 34, bestBowling: '7/137', economy: 2.9 },
      odi: { matches: 105, innings: 88, runs: 1322, highest: '60*', avg: 19.4, sr: 105.1, centuries: 0, fifties: 5, wickets: 190, bestBowling: '7/18', economy: 4.2 },
      t20: { matches: 93, innings: 53, runs: 440, highest: '48*', avg: 14.2, sr: 130.6, centuries: 0, fifties: 0, wickets: 152, bestBowling: '5/3', economy: 6.07 }
    }
  },
  {
    id: 'shubman-gill',
    name: 'Shubman Gill',
    fullName: 'Shubman Gill',
    country: 'India',
    countryCode: 'in',
    countryFlag: 'https://flagcdn.com/w160/in.png',
    image: '/images/players/shubman-gill.jpg',
    role: 'Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm offbreak',
    jerseyNumber: 77,
    born: 'Sep 08, 1999 (Age 26)',
    age: 26,
    birthPlace: 'Fazilka, Punjab',
    bio: 'Elegant top-order Indian batter and youngest cricketer to score a double century in Men\'s ODIs.',
    iccRank: { testBatting: 14, odiBatting: 1, t20Batting: 22 },
    stats: {
      test: { matches: 30, innings: 56, runs: 1850, highest: '128', avg: 36.3, sr: 59.4, centuries: 5, fifties: 7, wickets: 0, bestBowling: '0/0', economy: 0 },
      odi: { matches: 47, innings: 47, runs: 2328, highest: '208', avg: 58.2, sr: 101.7, centuries: 6, fifties: 13, wickets: 0, bestBowling: '0/0', economy: 0 },
      t20: { matches: 21, innings: 21, runs: 578, highest: '126*', avg: 30.4, sr: 139.3, centuries: 1, fifties: 3, wickets: 0, bestBowling: '0/0', economy: 0 }
    }
  },
  {
    id: 'rishabh-pant',
    name: 'Rishabh Pant',
    fullName: 'Rishabh Rajendra Pant',
    country: 'India',
    countryCode: 'in',
    countryFlag: 'https://flagcdn.com/w160/in.png',
    image: '/images/players/rishabh-pant.jpg',
    role: 'Wicketkeeper Batter',
    battingStyle: 'Left Handed Bat',
    bowlingStyle: 'None',
    jerseyNumber: 17,
    born: 'Oct 04, 1997 (Age 28)',
    age: 28,
    birthPlace: 'Roorkee, Uttarakhand',
    bio: 'Fearless left-handed wicketkeeper-batter famous for match-winning Test knocks in Australia and England.',
    iccRank: { testBatting: 7, odiBatting: 34, t20Batting: 38 },
    stats: {
      test: { matches: 41, innings: 71, runs: 2848, highest: '159*', avg: 42.5, sr: 73.6, centuries: 6, fifties: 14, wickets: 0, bestBowling: '0/0', economy: 0 },
      odi: { matches: 31, innings: 27, runs: 871, highest: '125*', avg: 33.5, sr: 106.2, centuries: 1, fifties: 5, wickets: 0, bestBowling: '0/0', economy: 0 },
      t20: { matches: 76, innings: 66, runs: 1209, highest: '65*', avg: 23.2, sr: 127.3, centuries: 0, fifties: 3, wickets: 0, bestBowling: '0/0', economy: 0 }
    }
  },
  {
    id: 'suryakumar-yadav',
    name: 'Suryakumar Yadav',
    fullName: 'Suryakumar Ashok Yadav',
    country: 'India',
    countryCode: 'in',
    countryFlag: 'https://flagcdn.com/w160/in.png',
    image: '/images/players/suryakumar-yadav.jpg',
    role: 'Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm medium',
    jerseyNumber: 63,
    born: 'Sep 14, 1990 (Age 35)',
    age: 35,
    birthPlace: 'Mumbai, Maharashtra',
    bio: 'India\'s T20I captain and 360-degree innovator renowned for audacious sweeps and scoops behind the wicket.',
    iccRank: { t20Batting: 2, odiBatting: 42 },
    stats: {
      test: { matches: 1, innings: 1, runs: 8, highest: '8', avg: 8.0, sr: 40.0, centuries: 0, fifties: 0, wickets: 0, bestBowling: '0/0', economy: 0 },
      odi: { matches: 37, innings: 35, runs: 773, highest: '72*', avg: 25.8, sr: 105.0, centuries: 0, fifties: 4, wickets: 0, bestBowling: '0/0', economy: 0 },
      t20: { matches: 78, innings: 74, runs: 2570, highest: '117', avg: 40.8, sr: 167.8, centuries: 4, fifties: 21, wickets: 0, bestBowling: '0/0', economy: 0 }
    }
  },
  {
    id: 'ravindra-jadeja',
    name: 'Ravindra Jadeja',
    fullName: 'Ravindrasinh Anirudhsinh Jadeja',
    country: 'India',
    countryCode: 'in',
    countryFlag: 'https://flagcdn.com/w160/in.png',
    image: '/images/players/ravindra-jadeja.jpg',
    role: 'All-Rounder',
    battingStyle: 'Left Handed Bat',
    bowlingStyle: 'Slow left-arm orthodox',
    jerseyNumber: 8,
    born: 'Dec 06, 1988 (Age 37)',
    age: 37,
    birthPlace: 'Navagam-Khed, Gujarat',
    bio: 'World\'s premier Test all-rounder combining pinpoint left-arm spin, vital lower-order runs, and electric fielding.',
    iccRank: { testBowling: 6, odiBowling: 12 },
    stats: {
      test: { matches: 79, innings: 117, runs: 3322, highest: '175*', avg: 35.7, sr: 52.8, centuries: 4, fifties: 22, wickets: 319, bestBowling: '7/42', economy: 2.5 },
      odi: { matches: 197, innings: 132, runs: 2756, highest: '87', avg: 32.4, sr: 85.1, centuries: 0, fifties: 13, wickets: 220, bestBowling: '5/33', economy: 4.9 },
      t20: { matches: 74, innings: 41, runs: 515, highest: '46*', avg: 21.5, sr: 127.2, centuries: 0, fifties: 0, wickets: 54, bestBowling: '3/15', economy: 7.1 }
    }
  },
  {
    id: 'mitchell-starc',
    name: 'Mitchell Starc',
    fullName: 'Mitchell Aaron Starc',
    country: 'Australia',
    countryCode: 'au',
    countryFlag: 'https://flagcdn.com/w160/au.png',
    image: '/images/players/mitchell-starc.jpg',
    role: 'Fast Bowler',
    battingStyle: 'Left Handed Bat',
    bowlingStyle: 'Left-arm fast',
    jerseyNumber: 56,
    born: 'Jan 30, 1990 (Age 36)',
    age: 36,
    birthPlace: 'Baulkham Hills, Sydney',
    bio: 'Express left-arm quick famous for late swing with the new ball and toe-crushing yorkers in ICC tournaments.',
    iccRank: { testBowling: 9, odiBowling: 11 },
    stats: {
      test: { matches: 92, innings: 176, runs: 2145, highest: '99', avg: 20.6, sr: 55.1, centuries: 0, fifties: 10, wickets: 372, bestBowling: '6/48', economy: 3.4 },
      odi: { matches: 125, innings: 125, runs: 542, highest: '52*', avg: 12.6, sr: 82.0, centuries: 0, fifties: 1, wickets: 244, bestBowling: '6/28', economy: 5.2 },
      t20: { matches: 65, innings: 65, runs: 98, highest: '14', avg: 8.9, sr: 112.6, centuries: 0, fifties: 0, wickets: 79, bestBowling: '4/20', economy: 7.7 }
    }
  },
  {
    id: 'glenn-maxwell',
    name: 'Glenn Maxwell',
    fullName: 'Glenn James Maxwell',
    country: 'Australia',
    countryCode: 'au',
    countryFlag: 'https://flagcdn.com/w160/au.png',
    image: '/images/players/glenn-maxwell.jpg',
    role: 'All-Rounder',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm offbreak',
    jerseyNumber: 32,
    born: 'Oct 14, 1988 (Age 37)',
    age: 37,
    birthPlace: 'Kew, Victoria',
    bio: 'Explosive match-winner and author of the unforgettable 201* against Afghanistan in the 2023 World Cup.',
    iccRank: { odiBatting: 18, t20Batting: 9 },
    stats: {
      test: { matches: 7, innings: 14, runs: 339, highest: '104', avg: 26.1, sr: 61.9, centuries: 1, fifties: 0, wickets: 8, bestBowling: '4/127', economy: 3.5 },
      odi: { matches: 145, innings: 132, runs: 3948, highest: '201*', avg: 34.0, sr: 126.7, centuries: 4, fifties: 23, wickets: 75, bestBowling: '4/40', economy: 5.5 },
      t20: { matches: 113, innings: 104, runs: 2600, highest: '145*', avg: 29.5, sr: 155.3, centuries: 5, fifties: 11, wickets: 43, bestBowling: '3/10', economy: 7.6 }
    }
  },
  {
    id: 'joe-root',
    name: 'Joe Root',
    fullName: 'Joseph Edward Root',
    country: 'England',
    countryCode: 'gb-eng',
    countryFlag: 'https://flagcdn.com/w160/gb-eng.png',
    image: '/images/players/joe-root.jpg',
    role: 'Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm offbreak',
    jerseyNumber: 66,
    born: 'Dec 30, 1990 (Age 35)',
    age: 35,
    birthPlace: 'Sheffield, Yorkshire',
    bio: 'England\'s all-time leading Test run-scorer and one of the modern era\'s most prolific red-ball technicians.',
    iccRank: { testBatting: 1, odiBatting: 19 },
    stats: {
      test: { matches: 150, innings: 274, runs: 12777, highest: '262', avg: 50.9, sr: 57.1, centuries: 35, fifties: 64, wickets: 71, bestBowling: '5/8', economy: 3.4 },
      odi: { matches: 171, innings: 160, runs: 6522, highest: '133*', avg: 47.6, sr: 86.7, centuries: 16, fifties: 39, wickets: 27, bestBowling: '3/52', economy: 5.8 },
      t20: { matches: 32, innings: 30, runs: 893, highest: '90*', avg: 35.7, sr: 126.3, centuries: 0, fifties: 5, wickets: 6, bestBowling: '2/9', economy: 7.9 }
    }
  },
  {
    id: 'kagiso-rabada',
    name: 'Kagiso Rabada',
    fullName: 'Kagiso Rabada',
    country: 'South Africa',
    countryCode: 'za',
    countryFlag: 'https://flagcdn.com/w160/za.png',
    image: '/images/players/kagiso-rabada.jpg',
    role: 'Fast Bowler',
    battingStyle: 'Left Handed Bat',
    bowlingStyle: 'Right-arm fast',
    jerseyNumber: 25,
    born: 'May 25, 1995 (Age 30)',
    age: 30,
    birthPlace: 'Johannesburg, Gauteng',
    bio: 'Spearhead of the Proteas pace attack with one of the best Test strike rates in cricket history.',
    iccRank: { testBowling: 2, odiBowling: 10 },
    stats: {
      test: { matches: 67, innings: 121, runs: 960, highest: '47', avg: 11.4, sr: 54.0, centuries: 0, fifties: 0, wickets: 313, bestBowling: '7/112', economy: 3.3 },
      odi: { matches: 101, innings: 99, runs: 388, highest: '31*', avg: 14.4, sr: 80.5, centuries: 0, fifties: 0, wickets: 157, bestBowling: '6/16', economy: 5.0 },
      t20: { matches: 65, innings: 65, runs: 151, highest: '22', avg: 10.8, sr: 118.0, centuries: 0, fifties: 0, wickets: 71, bestBowling: '3/18', economy: 8.3 }
    }
  },
  {
    id: 'shaheen-afridi',
    name: 'Shaheen Afridi',
    fullName: 'Shaheen Shah Afridi',
    country: 'Pakistan',
    countryCode: 'pk',
    countryFlag: 'https://flagcdn.com/w160/pk.png',
    image: '/images/players/shaheen-afridi.jpg',
    role: 'Fast Bowler',
    battingStyle: 'Left Handed Bat',
    bowlingStyle: 'Left-arm fast',
    jerseyNumber: 10,
    born: 'Apr 06, 2000 (Age 25)',
    age: 25,
    birthPlace: 'Landi Kotal, Khyber',
    bio: 'Towering left-arm paceman renowned for lethal inswinging yorkers in the very first over.',
    iccRank: { testBowling: 14, odiBowling: 5, t20Bowling: 11 },
    stats: {
      test: { matches: 31, innings: 53, runs: 222, highest: '29', avg: 8.5, sr: 62.0, centuries: 0, fifties: 0, wickets: 116, bestBowling: '6/51', economy: 3.2 },
      odi: { matches: 56, innings: 55, runs: 235, highest: '25*', avg: 12.4, sr: 94.0, centuries: 0, fifties: 0, wickets: 112, bestBowling: '6/35', economy: 5.5 },
      t20: { matches: 73, innings: 73, runs: 214, highest: '22*', avg: 11.9, sr: 132.1, centuries: 0, fifties: 0, wickets: 97, bestBowling: '4/22', economy: 7.7 }
    }
  },
  {
    id: 'mohammad-rizwan',
    name: 'Mohammad Rizwan',
    fullName: 'Mohammad Rizwan',
    country: 'Pakistan',
    countryCode: 'pk',
    countryFlag: 'https://flagcdn.com/w160/pk.png',
    image: '/images/players/mohammad-rizwan.jpg',
    role: 'Wicketkeeper Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'None',
    jerseyNumber: 16,
    born: 'Jun 01, 1992 (Age 33)',
    age: 33,
    birthPlace: 'Peshawar, Khyber Pakhtunkhwa',
    bio: 'Pakistan\'s white-ball captain and dependable wicketkeeper-batter with exceptional T20I consistency.',
    iccRank: { testBatting: 17, odiBatting: 21, t20Batting: 6 },
    stats: {
      test: { matches: 35, innings: 59, runs: 2049, highest: '171*', avg: 41.8, sr: 53.2, centuries: 3, fifties: 11, wickets: 0, bestBowling: '0/0', economy: 0 },
      odi: { matches: 80, innings: 72, runs: 2341, highest: '131*', avg: 41.8, sr: 88.2, centuries: 4, fifties: 14, wickets: 0, bestBowling: '0/0', economy: 0 },
      t20: { matches: 102, innings: 90, runs: 3313, highest: '104*', avg: 48.7, sr: 126.5, centuries: 1, fifties: 29, wickets: 0, bestBowling: '0/0', economy: 0 }
    }
  },
  {
    id: 'kane-williamson',
    name: 'Kane Williamson',
    fullName: 'Kane Stuart Williamson',
    country: 'New Zealand',
    countryCode: 'nz',
    countryFlag: 'https://flagcdn.com/w160/nz.png',
    image: '/images/players/kane-williamson.jpg',
    role: 'Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm offbreak',
    jerseyNumber: 22,
    born: 'Aug 08, 1990 (Age 35)',
    age: 35,
    birthPlace: 'Tauranga, Bay of Plenty',
    bio: 'New Zealand\'s greatest ever Test batter and World Test Championship winning captain with classical poise.',
    iccRank: { testBatting: 2, odiBatting: 12 },
    stats: {
      test: { matches: 103, innings: 182, runs: 9035, highest: '251', avg: 54.8, sr: 51.4, centuries: 32, fifties: 36, wickets: 30, bestBowling: '4/44', economy: 3.4 },
      odi: { matches: 165, innings: 157, runs: 6810, highest: '148', avg: 48.6, sr: 81.2, centuries: 13, fifties: 45, wickets: 37, bestBowling: '4/22', economy: 5.4 },
      t20: { matches: 93, innings: 90, runs: 2575, highest: '95', avg: 33.4, sr: 123.1, centuries: 0, fifties: 18, wickets: 6, bestBowling: '2/16', economy: 8.3 }
    }
  },
  {
    id: 'trent-boult',
    name: 'Trent Boult',
    fullName: 'Trent Alexander Boult',
    country: 'New Zealand',
    countryCode: 'nz',
    countryFlag: 'https://flagcdn.com/w160/nz.png',
    image: '/images/players/trent-boult.jpg',
    role: 'Fast Bowler',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Left-arm fast-medium',
    jerseyNumber: 18,
    born: 'Jul 22, 1989 (Age 36)',
    age: 36,
    birthPlace: 'Rotorua, Bay of Plenty',
    bio: 'Master of new-ball swing bowling for the Black Caps across World Cups and Test victories worldwide.',
    iccRank: { odiBowling: 7, t20Bowling: 14 },
    stats: {
      test: { matches: 78, innings: 149, runs: 759, highest: '52*', avg: 14.3, sr: 67.2, centuries: 0, fifties: 1, wickets: 317, bestBowling: '6/30', economy: 2.9 },
      odi: { matches: 114, innings: 113, runs: 215, highest: '21*', avg: 9.0, sr: 75.7, centuries: 0, fifties: 0, wickets: 211, bestBowling: '7/34', economy: 4.9 },
      t20: { matches: 61, innings: 61, runs: 58, highest: '16', avg: 6.4, sr: 105.5, centuries: 0, fifties: 0, wickets: 83, bestBowling: '4/13', economy: 7.7 }
    }
  },
  {
    id: 'wanindu-hasaranga',
    name: 'Wanindu Hasaranga',
    fullName: 'Pinnaduwage Wanindu Hasaranga de Silva',
    country: 'Sri Lanka',
    countryCode: 'lk',
    countryFlag: 'https://flagcdn.com/w160/lk.png',
    image: '/images/players/wanindu-hasaranga.jpg',
    role: 'All-Rounder',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'Right-arm legbreak googly',
    jerseyNumber: 49,
    born: 'Jul 29, 1997 (Age 28)',
    age: 28,
    birthPlace: 'Galle, Southern Province',
    bio: 'Sri Lanka\'s premier white-ball leg-spinner and dynamic lower-order hitter.',
    iccRank: { t20Bowling: 3, odiBowling: 16 },
    stats: {
      test: { matches: 4, innings: 8, runs: 196, highest: '59', avg: 28.0, sr: 67.4, centuries: 0, fifties: 1, wickets: 4, bestBowling: '4/171', economy: 4.1 },
      odi: { matches: 60, innings: 53, runs: 966, highest: '80*', avg: 22.5, sr: 109.9, centuries: 0, fifties: 4, wickets: 96, bestBowling: '7/19', economy: 5.1 },
      t20: { matches: 74, innings: 61, runs: 702, highest: '71', avg: 15.3, sr: 129.8, centuries: 0, fifties: 2, wickets: 125, bestBowling: '4/9', economy: 6.9 }
    }
  },
  {
    id: 'pathum-nissanka',
    name: 'Pathum Nissanka',
    fullName: 'Pathum Nissanka Silva',
    country: 'Sri Lanka',
    countryCode: 'lk',
    countryFlag: 'https://flagcdn.com/w160/lk.png',
    image: '/images/players/pathum-nissanka.jpg',
    role: 'Batter',
    battingStyle: 'Right Handed Bat',
    bowlingStyle: 'None',
    jerseyNumber: 18,
    born: 'May 18, 1998 (Age 27)',
    age: 27,
    birthPlace: 'Galle, Southern Province',
    bio: 'First Sri Lankan batter to score a double century in Men\'s ODIs and an anchor across all three formats.',
    iccRank: { odiBatting: 7, t20Batting: 14, testBatting: 19 },
    stats: {
      test: { matches: 14, innings: 25, runs: 954, highest: '127*', avg: 41.5, sr: 55.2, centuries: 2, fifties: 6, wickets: 0, bestBowling: '0/0', economy: 0 },
      odi: { matches: 60, innings: 59, runs: 2354, highest: '210*', avg: 43.6, sr: 90.4, centuries: 6, fifties: 14, wickets: 0, bestBowling: '0/0', economy: 0 },
      t20: { matches: 59, innings: 58, runs: 1621, highest: '90', avg: 29.5, sr: 121.8, centuries: 0, fifties: 13, wickets: 0, bestBowling: '0/0', economy: 0 }
    }
  },
  ...expandedPlayerProfiles
];

const squadLineups = {
  ind: [
    ['virat-kohli', 'Virat Kohli', 'Batter'],
    ['rohit-sharma', 'Rohit Sharma', 'Batter'],
    ['shubman-gill', 'Shubman Gill', 'Batter'],
    ['yashasvi-jaiswal', 'Yashasvi Jaiswal', 'Batter'],
    ['suryakumar-yadav', 'Suryakumar Yadav', 'Batter'],
    ['rishabh-pant', 'Rishabh Pant', 'Wicketkeeper Batter'],
    ['hardik-pandya', 'Hardik Pandya', 'All-Rounder'],
    ['ravindra-jadeja', 'Ravindra Jadeja', 'All-Rounder'],
    ['kuldeep-yadav', 'Kuldeep Yadav', 'Spin Bowler'],
    ['jasprit-bumrah', 'Jasprit Bumrah', 'Fast Bowler'],
    ['mohammed-shami', 'Mohammed Shami', 'Fast Bowler'],
  ],
  aus: [
    ['pat-cummins', 'Pat Cummins', 'Fast Bowler'],
    ['travis-head', 'Travis Head', 'Batter'],
    ['steve-smith', 'Steve Smith', 'Batter'],
    ['mitchell-starc', 'Mitchell Starc', 'Fast Bowler'],
    ['glenn-maxwell', 'Glenn Maxwell', 'All-Rounder'],
    ['marnus-labuschagne', 'Marnus Labuschagne', 'Batter'],
    ['alex-carey', 'Alex Carey', 'Wicketkeeper Batter'],
    ['josh-hazlewood', 'Josh Hazlewood', 'Fast Bowler'],
    ['nathan-lyon', 'Nathan Lyon', 'Spin Bowler'],
    ['mitchell-marsh', 'Mitchell Marsh', 'All-Rounder'],
    ['cameron-green', 'Cameron Green', 'All-Rounder'],
  ],
  eng: [
    ['ben-stokes', 'Ben Stokes', 'All-Rounder'],
    ['jos-buttler', 'Jos Buttler', 'Wicketkeeper Batter'],
    ['joe-root', 'Joe Root', 'Batter'],
    ['harry-brook', 'Harry Brook', 'Batter'],
    ['jofra-archer', 'Jofra Archer', 'Fast Bowler'],
    ['mark-wood', 'Mark Wood', 'Fast Bowler'],
    ['adil-rashid', 'Adil Rashid', 'Spin Bowler'],
    ['phil-salt', 'Phil Salt', 'Wicketkeeper Batter'],
    ['jonny-bairstow', 'Jonny Bairstow', 'Wicketkeeper Batter'],
    ['ollie-pope', 'Ollie Pope', 'Batter'],
    ['moeen-ali', 'Moeen Ali', 'All-Rounder'],
  ],
  sa: [
    ['heinrich-klaasen', 'Heinrich Klaasen', 'Wicketkeeper Batter'],
    ['kagiso-rabada', 'Kagiso Rabada', 'Fast Bowler'],
    ['temba-bavuma', 'Temba Bavuma', 'Batter'],
    ['quinton-de-kock', 'Quinton de Kock', 'Wicketkeeper Batter'],
    ['aiden-markram', 'Aiden Markram', 'Batter'],
    ['david-miller', 'David Miller', 'Batter'],
    ['marco-jansen', 'Marco Jansen', 'All-Rounder'],
    ['anrich-nortje', 'Anrich Nortje', 'Fast Bowler'],
    ['keshav-maharaj', 'Keshav Maharaj', 'Spin Bowler'],
    ['lungi-ngidi', 'Lungi Ngidi', 'Fast Bowler'],
    ['tristan-stubbs', 'Tristan Stubbs', 'Batter'],
  ],
  pak: [
    ['babar-azam', 'Babar Azam', 'Batter'],
    ['shaheen-afridi', 'Shaheen Afridi', 'Fast Bowler'],
    ['mohammad-rizwan', 'Mohammad Rizwan', 'Wicketkeeper Batter'],
    ['fakhar-zaman', 'Fakhar Zaman', 'Batter'],
    ['naseem-shah', 'Naseem Shah', 'Fast Bowler'],
    ['shadab-khan', 'Shadab Khan', 'All-Rounder'],
    ['haris-rauf', 'Haris Rauf', 'Fast Bowler'],
    ['mohammad-nawaz', 'Mohammad Nawaz', 'All-Rounder'],
    ['imam-ul-haq', 'Imam-ul-Haq', 'Batter'],
    ['abrar-ahmed', 'Abrar Ahmed', 'Spin Bowler'],
    ['saim-ayub', 'Saim Ayub', 'Batter'],
  ],
  nz: [
    ['kane-williamson', 'Kane Williamson', 'Batter'],
    ['trent-boult', 'Trent Boult', 'Fast Bowler'],
    ['tim-southee', 'Tim Southee', 'Fast Bowler'],
    ['mitchell-santner', 'Mitchell Santner', 'All-Rounder'],
    ['daryl-mitchell', 'Daryl Mitchell', 'All-Rounder'],
    ['devon-conway', 'Devon Conway', 'Wicketkeeper Batter'],
    ['glenn-phillips', 'Glenn Phillips', 'All-Rounder'],
    ['rachin-ravindra', 'Rachin Ravindra', 'All-Rounder'],
    ['lockie-ferguson', 'Lockie Ferguson', 'Fast Bowler'],
    ['tom-latham', 'Tom Latham', 'Wicketkeeper Batter'],
    ['finn-allen', 'Finn Allen', 'Batter'],
    ['martin-guptill', 'Martin Guptill', 'Batter'],
  ],
  afg: [
    ['rashid-khan', 'Rashid Khan', 'Spin Bowler'],
    ['mohammad-nabi', 'Mohammad Nabi', 'All-Rounder'],
    ['rahmanullah-gurbaz', 'Rahmanullah Gurbaz', 'Wicketkeeper Batter'],
    ['ibrahim-zadran', 'Ibrahim Zadran', 'Batter'],
    ['azmatullah-omarzai', 'Azmatullah Omarzai', 'All-Rounder'],
    ['mujeeb-ur-rahman', 'Mujeeb Ur Rahman', 'Spin Bowler'],
    ['noor-ahmad', 'Noor Ahmad', 'Spin Bowler'],
    ['fazalhaq-farooqi', 'Fazalhaq Farooqi', 'Fast Bowler'],
    ['naveen-ul-haq', 'Naveen-ul-Haq', 'Fast Bowler'],
    ['hashmatullah-shahidi', 'Hashmatullah Shahidi', 'Batter'],
    ['gulbadin-naib', 'Gulbadin Naib', 'All-Rounder'],
  ],
  sl: [
    ['wanindu-hasaranga', 'Wanindu Hasaranga', 'All-Rounder'],
    ['pathum-nissanka', 'Pathum Nissanka', 'Batter'],
    ['kusal-mendis', 'Kusal Mendis', 'Wicketkeeper Batter'],
    ['charith-asalanka', 'Charith Asalanka', 'Batter'],
    ['matheesha-pathirana', 'Matheesha Pathirana', 'Fast Bowler'],
    ['maheesh-theekshana', 'Maheesh Theekshana', 'Spin Bowler'],
    ['dasun-shanaka', 'Dasun Shanaka', 'All-Rounder'],
    ['dushmantha-chameera', 'Dushmantha Chameera', 'Fast Bowler'],
    ['angelo-mathews', 'Angelo Mathews', 'All-Rounder'],
    ['dimuth-karunaratne', 'Dimuth Karunaratne', 'Batter'],
    ['dinesh-chandimal', 'Dinesh Chandimal', 'Wicketkeeper Batter'],
    ['lasith-malinga', 'Lasith Malinga', 'Fast Bowler'],
  ],
};

const playerImageExtensions = new Set(['shadab-khan']);

for (const team of teams) {
  const lineup = squadLineups[team.id];
  team.squad = lineup.map(([id, name, role]) => {
    let player = players.find((candidate) => candidate.id === id);
    if (!player) {
      player = {
        id,
        name,
        fullName: name,
        country: team.name,
        countryCode: team.code,
        countryFlag: team.flag,
        image: `/images/players/${id}.${playerImageExtensions.has(id) ? 'png' : 'jpg'}`,
        role,
        battingStyle: '—',
        bowlingStyle: '—',
        bio: `${name} is listed in the ${team.name} squad. Verified career statistics are not included in this demo profile.`,
        statsAvailable: false,
      };
      players.push(player);
    }

    return {
      id: player.id,
      name: player.name,
      role: player.role,
      image: player.image,
    };
  });
}

const matchDataYear = new Date().getFullYear();

export const matches = [
  {
    _id: 'm1',
    title: 'India vs Australia, T20 Demo',
    series: `International T20 Demo ${matchDataYear}`,
    isDemo: true,
    matchFormat: 'T20',
    status: 'LIVE',
    statusNote: 'India need 14 runs in 9 balls to win',
    venue: 'Melbourne Cricket Ground, Melbourne',
    date: 'Today',
    time: 'Live Now',
    toss: 'India won the toss and elected to field',
    featured: true,
    currentInning: 2,
    battingTeam: 'teamB',
    target: 196,
    requiredRunRate: 9.33,
    currentRunRate: 9.83,
    
    teamA: {
      id: 'aus',
      name: 'Australia',
      shortName: 'AUS',
      flag: 'https://flagcdn.com/w160/au.png',
      score: '195/6',
      overs: '20.0',
      crr: 9.75,
      inningsRuns: 195,
      inningsWickets: 6,
      inningsBalls: 120
    },

    teamB: {
      id: 'ind',
      name: 'India',
      shortName: 'IND',
      flag: 'https://flagcdn.com/w160/in.png',
      score: '182/4',
      overs: '18.3',
      crr: 9.83,
      inningsRuns: 182,
      inningsWickets: 4,
      inningsBalls: 111
    },

    batsmen: [
      {
        id: 'virat-kohli',
        name: 'Virat Kohli',
        runs: 78,
        balls: 46,
        fours: 7,
        sixes: 3,
        sr: 169.57,
        outStatus: 'batting',
        isBatting: true,
        isStriker: true
      },
      {
        id: 'hardik-pandya',
        name: 'Hardik Pandya',
        runs: 24,
        balls: 11,
        fours: 2,
        sixes: 2,
        sr: 218.18,
        outStatus: 'batting',
        isBatting: true,
        isStriker: false
      }
    ],

    bowlers: [
      {
        id: 'pat-cummins',
        name: 'Pat Cummins',
        overs: 3.3,
        maidens: 0,
        runs: 36,
        wickets: 1,
        economy: 10.28,
        isBowling: true
      },
      {
        id: 'mitchell-starc',
        name: 'Mitchell Starc',
        overs: 4.0,
        maidens: 0,
        runs: 41,
        wickets: 2,
        economy: 10.25,
        isBowling: false
      }
    ],

    scorecard: {
      inning1: {
        team: 'Australia',
        total: '195/6 (20.0 Ov)',
        overs: '20.0',
        extras: '11 (w 6, nb 1, b 1, lb 3)',
        batting: [
          { id: 'travis-head', name: 'Travis Head', runs: 64, balls: 32, fours: 8, sixes: 3, sr: 200.0, outStatus: 'c Bumrah b Pandya' },
          { id: 'steve-smith', name: 'Steve Smith', runs: 42, balls: 31, fours: 4, sixes: 1, sr: 135.48, outStatus: 'b Bumrah' },
          { id: 'glenn-maxwell', name: 'Glenn Maxwell', runs: 38, balls: 19, fours: 3, sixes: 3, sr: 200.0, outStatus: 'c Rohit b Bumrah' },
          { id: 'marcus-stoinis', name: 'Marcus Stoinis', runs: 18, balls: 14, fours: 1, sixes: 1, sr: 128.57, outStatus: 'c & b Pandya' },
          { id: 'pat-cummins', name: 'Pat Cummins (c)', runs: 14, balls: 8, fours: 1, sixes: 1, sr: 175.0, outStatus: 'not out' },
          { id: 'mitchell-starc', name: 'Mitchell Starc', runs: 6, balls: 4, fours: 0, sixes: 0, sr: 150.0, outStatus: 'run out' }
        ],
        bowling: [
          { id: 'jasprit-bumrah', name: 'Jasprit Bumrah', overs: 4.0, maidens: 0, runs: 28, wickets: 2, economy: 7.0 },
          { id: 'hardik-pandya', name: 'Hardik Pandya', overs: 4.0, maidens: 0, runs: 38, wickets: 2, economy: 9.5 },
          { id: 'arshdeep-singh', name: 'Arshdeep Singh', overs: 4.0, maidens: 0, runs: 45, wickets: 1, economy: 11.25 },
          { id: 'kuldeep-yadav', name: 'Kuldeep Yadav', overs: 4.0, maidens: 0, runs: 36, wickets: 0, economy: 9.0 }
        ],
        fallOfWickets: [
          { score: '82/1', over: '7.4', player: 'Travis Head' },
          { score: '135/2', over: '13.1', player: 'Steve Smith' },
          { score: '168/3', over: '16.5', player: 'Glenn Maxwell' },
          { score: '184/4', over: '18.4', player: 'Marcus Stoinis' }
        ]
      },
      inning2: {
        team: 'India',
        total: '182/4 (18.3 Ov)',
        overs: '18.3',
        extras: '7 (w 4, nb 1, b 0, lb 2)',
        batting: [
          { id: 'rohit-sharma', name: 'Rohit Sharma (c)', runs: 47, balls: 24, fours: 5, sixes: 3, sr: 195.83, outStatus: 'c Head b Starc' },
          { id: 'shubman-gill', name: 'Shubman Gill', runs: 18, balls: 14, fours: 2, sixes: 0, sr: 128.57, outStatus: 'b Cummins' },
          { id: 'virat-kohli', name: 'Virat Kohli', runs: 78, balls: 46, fours: 7, sixes: 3, sr: 169.57, outStatus: 'not out', isBatting: true, isStriker: true },
          { id: 'suryakumar-yadav', name: 'Suryakumar Yadav', runs: 12, balls: 8, fours: 1, sixes: 1, sr: 150.0, outStatus: 'c Maxwell b Zampa' },
          { id: 'rishabh-pant', name: 'Rishabh Pant (wk)', runs: 3, balls: 5, fours: 0, sixes: 0, sr: 60.0, outStatus: 'b Starc' },
          { id: 'hardik-pandya', name: 'Hardik Pandya', runs: 24, balls: 11, fours: 2, sixes: 2, sr: 218.18, outStatus: 'not out', isBatting: true, isStriker: false }
        ],
        bowling: [
          { id: 'mitchell-starc', name: 'Mitchell Starc', overs: 4.0, maidens: 0, runs: 41, wickets: 2, economy: 10.25 },
          { id: 'pat-cummins', name: 'Pat Cummins', overs: 3.3, maidens: 0, runs: 36, wickets: 1, economy: 10.28, isBowling: true },
          { id: 'adam-zampa', name: 'Adam Zampa', overs: 4.0, maidens: 0, runs: 38, wickets: 1, economy: 9.5 },
          { id: 'josh-hazlewood', name: 'Josh Hazlewood', overs: 4.0, maidens: 0, runs: 42, wickets: 0, economy: 10.5 }
        ],
        fallOfWickets: [
          { score: '62/1', over: '5.2', player: 'Shubman Gill' },
          { score: '78/2', over: '7.1', player: 'Rohit Sharma' },
          { score: '112/3', over: '11.4', player: 'Suryakumar Yadav' },
          { score: '138/4', over: '14.2', player: 'Rishabh Pant' }
        ]
      }
    },

    commentary: [
      {
        id: 'c1',
        ball: '18.3',
        over: 19,
        runs: 6,
        tag: 'SIX',
        text: 'SIX! What a shot by Virat Kohli! Full delivery right in the slot, Kohli clears his front foot and lofts it cleanly over long-off. The MCG erupts into pure ecstasy!',
        bowler: 'Pat Cummins',
        batsman: 'Virat Kohli'
      },
      {
        id: 'c2',
        ball: '18.2',
        over: 19,
        runs: 1,
        tag: 'SINGLE',
        text: 'Back of a length, Hardik Pandya pulls it down towards deep mid-wicket for a sharp single. Brings Kohli back on strike.',
        bowler: 'Pat Cummins',
        batsman: 'Hardik Pandya'
      },
      {
        id: 'c3',
        ball: '18.1',
        over: 19,
        runs: 4,
        tag: 'FOUR',
        text: 'FOUR! Dispatched with sheer ferocity! Pandya carves the wide yorker behind point to the boundary ropes!',
        bowler: 'Pat Cummins',
        batsman: 'Hardik Pandya'
      },
      {
        id: 'c4',
        ball: '17.6',
        over: 18,
        runs: 1,
        tag: 'SINGLE',
        text: 'Speared into the toes by Starc, Kohli digs it out towards mid-on and scrambles through for a tight run. Keeps strike for the penultimate over.',
        bowler: 'Mitchell Starc',
        batsman: 'Virat Kohli'
      },
      {
        id: 'c5',
        ball: '17.5',
        over: 18,
        runs: 4,
        tag: 'FOUR',
        text: 'FOUR! Signature Virat Kohli cover drive! He leans into the flight, head right over the ball, beats the diving cover fielder and races across the lush turf.',
        bowler: 'Mitchell Starc',
        batsman: 'Virat Kohli'
      },
      {
        id: 'c6',
        ball: '17.4',
        over: 18,
        runs: 2,
        tag: 'TWO',
        text: 'Short and angled into the ribs, Kohli pulls towards deep square leg. Electric running between the wickets - two runs safely completed.',
        bowler: 'Mitchell Starc',
        batsman: 'Virat Kohli'
      }
    ]
  },
  {
    _id: 'm2',
    title: 'England vs South Africa, Test Demo',
    series: `International Test Demo ${matchDataYear}`,
    isDemo: true,
    matchFormat: 'TEST',
    status: 'LIVE',
    statusNote: 'Day 3 - Session 2: South Africa trail by 38 runs',
    venue: "Lord's Cricket Ground, London",
    date: 'Day 3',
    time: 'Live',
    toss: 'England won the toss and elected to bat',
    featured: false,
    currentInning: 3,
    battingTeam: 'teamB',
    teamA: {
      id: 'eng',
      name: 'England',
      shortName: 'ENG',
      flag: 'https://flagcdn.com/w160/gb-eng.png',
      score: '342 & 186/5',
      overs: '48.2',
      crr: 3.85
    },
    teamB: {
      id: 'sa',
      name: 'South Africa',
      shortName: 'SA',
      flag: 'https://flagcdn.com/w160/za.png',
      score: '286',
      overs: '84.4',
      crr: 3.37
    },
    batsmen: [
      { id: 'joe-root', name: 'Joe Root', runs: 74, balls: 112, fours: 9, sixes: 0, sr: 66.07, outStatus: 'batting', isBatting: true, isStriker: true },
      { id: 'ben-stokes', name: 'Ben Stokes (c)', runs: 28, balls: 40, fours: 3, sixes: 1, sr: 70.0, outStatus: 'batting', isBatting: true, isStriker: false }
    ],
    bowlers: [
      { id: 'kagiso-rabada', name: 'Kagiso Rabada', overs: 14.2, maidens: 3, runs: 52, wickets: 3, economy: 3.62, isBowling: true }
    ],
    scorecard: {
      inning1: { team: 'England', total: '342 all out (82.1 Ov)', extras: '14' },
      inning2: { team: 'South Africa', total: '286 all out (84.4 Ov)', extras: '12' },
      inning3: { team: 'England', total: '186/5 (48.2 Ov)', extras: '8' }
    },
    commentary: [
      { id: 'c201', ball: '48.2', over: 49, runs: 1, tag: 'SINGLE', text: 'Root pushes Rabada to deep cover for a comfortable single.', bowler: 'Kagiso Rabada', batsman: 'Joe Root' },
      { id: 'c202', ball: '48.1', over: 49, runs: 0, tag: 'DOT', text: 'Good length delivery outside off, left alone by Root.', bowler: 'Kagiso Rabada', batsman: 'Joe Root' }
    ]
  },
  {
    _id: 'm3',
    title: 'India vs England, T20 Demo',
    series: `International T20 Demo ${matchDataYear}`,
    isDemo: true,
    matchFormat: 'T20',
    status: 'UPCOMING',
    statusNote: 'Match starts at 7:00 PM IST (13:30 GMT)',
    venue: 'Wankhede Stadium, Mumbai',
    date: 'Tomorrow',
    time: '19:00 IST',
    toss: 'Toss at 18:30 IST',
    featured: false,
    teamA: {
      id: 'ind',
      name: 'India',
      shortName: 'IND',
      flag: 'https://flagcdn.com/w160/in.png',
      score: 'Yet to Bat',
      overs: '0.0'
    },
    teamB: {
      id: 'eng',
      name: 'England',
      shortName: 'ENG',
      flag: 'https://flagcdn.com/w160/gb-eng.png',
      score: 'Yet to Bat',
      overs: '0.0'
    },
    commentary: [
      { id: 'c301', ball: '0.0', over: 0, runs: 0, tag: 'INFO', text: 'Pitch report: Fast outfield with true bounce. High-scoring encounter anticipated under the Mumbai lights.' }
    ]
  },
  {
    _id: 'm4',
    title: 'Pakistan vs New Zealand, ODI Demo',
    series: `International ODI Demo ${matchDataYear}`,
    isDemo: true,
    matchFormat: 'ODI',
    status: 'UPCOMING',
    statusNote: 'Pakistan lead 3-match series 1-0',
    venue: 'National Stadium, Karachi',
    date: 'In 2 Days',
    time: '14:30 IST',
    toss: 'Toss at 14:00 IST',
    featured: false,
    teamA: {
      id: 'pak',
      name: 'Pakistan',
      shortName: 'PAK',
      flag: 'https://flagcdn.com/w160/pk.png',
      score: 'Yet to Bat',
      overs: '0.0'
    },
    teamB: {
      id: 'nz',
      name: 'New Zealand',
      shortName: 'NZ',
      flag: 'https://flagcdn.com/w160/nz.png',
      score: 'Yet to Bat',
      overs: '0.0'
    },
    commentary: []
  },
  {
    _id: 'm5',
    title: 'CSK vs KKR, T20 Demo',
    series: `Domestic T20 Demo ${matchDataYear}`,
    isDemo: true,
    matchFormat: 'T20',
    status: 'COMPLETED',
    statusNote: 'CSK won by 5 wickets (with 2 balls remaining)',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    date: 'Yesterday',
    time: 'Match Ended',
    toss: 'CSK won the toss and elected to field',
    featured: false,
    teamA: {
      id: 'csk',
      name: 'Chennai Super Kings',
      shortName: 'CSK',
      flag: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 54'%3E%3Crect width='80' height='54' rx='6' fill='%23f9cd05'/%3E%3Ctext x='40' y='34' font-family='Arial,sans-serif' font-weight='900' font-size='22' fill='%2300338d' text-anchor='middle'%3ECSK%3C/text%3E%3C/svg%3E",
      score: '184/5',
      overs: '19.4',
      crr: 9.35
    },
    teamB: {
      id: 'kkr',
      name: 'Kolkata Knight Riders',
      shortName: 'KKR',
      flag: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 54'%3E%3Crect width='80' height='54' rx='6' fill='%233a225d'/%3E%3Ctext x='40' y='34' font-family='Arial,sans-serif' font-weight='900' font-size='22' fill='%23d4af37' text-anchor='middle'%3EKKR%3C/text%3E%3C/svg%3E",
      score: '180/7',
      overs: '20.0',
      crr: 9.0
    },
    scorecard: {
      inning1: {
        team: 'Kolkata Knight Riders',
        total: '180/7 (20.0 Ov)',
        overs: '20.0',
        extras: '9 (w 6, nb 1, b 1, lb 1)',
        batting: [
          { id: 'venkatesh-iyer', name: 'Venkatesh Iyer', runs: 42, balls: 28, fours: 4, sixes: 2, sr: 150.0, outStatus: 'c Jadeja b Chahar' },
          { id: 'rahmanullah-gurbaz', name: 'Rahmanullah Gurbaz (wk)', runs: 18, balls: 13, fours: 2, sixes: 1, sr: 138.46, outStatus: 'b Theekshana' },
          { id: 'shreyas-iyer', name: 'Shreyas Iyer (c)', runs: 31, balls: 22, fours: 3, sixes: 1, sr: 140.91, outStatus: 'c Gaikwad b Jadeja' },
          { id: 'rinku-singh', name: 'Rinku Singh', runs: 22, balls: 15, fours: 1, sixes: 1, sr: 146.67, outStatus: 'c Dhoni b Bravo' },
          { id: 'andre-russell', name: 'Andre Russell', runs: 34, balls: 19, fours: 2, sixes: 2, sr: 178.95, outStatus: 'c Dube b Chahar' },
          { id: 'nitish-rana', name: 'Nitish Rana', runs: 12, balls: 9, fours: 1, sixes: 0, sr: 133.33, outStatus: 'b Jadeja' },
          { id: 'ramandeep-singh', name: 'Ramandeep Singh', runs: 4, balls: 3, fours: 0, sixes: 0, sr: 133.33, outStatus: 'run out (Gaikwad/Dhoni)' },
          { id: 'sunil-narine', name: 'Sunil Narine', runs: 8, balls: 5, fours: 1, sixes: 0, sr: 160.0, outStatus: 'not out' }
        ],
        bowling: [
          { id: 'deepak-chahar', name: 'Deepak Chahar', overs: 4.0, maidens: 0, runs: 35, wickets: 2, economy: 8.75 },
          { id: 'tushar-deshpande', name: 'Tushar Deshpande', overs: 4.0, maidens: 0, runs: 29, wickets: 0, economy: 7.25 },
          { id: 'ravindra-jadeja', name: 'Ravindra Jadeja', overs: 4.0, maidens: 0, runs: 31, wickets: 2, economy: 7.75 },
          { id: 'dwayne-bravo', name: 'Dwayne Bravo', overs: 4.0, maidens: 0, runs: 40, wickets: 1, economy: 10.0 },
          { id: 'maheesh-theekshana', name: 'Maheesh Theekshana', overs: 4.0, maidens: 0, runs: 36, wickets: 1, economy: 9.0 }
        ],
        fallOfWickets: [
          { score: '46/1', over: '5.1', player: 'Rahmanullah Gurbaz' },
          { score: '78/2', over: '9.2', player: 'Shreyas Iyer' },
          { score: '104/3', over: '12.4', player: 'Rinku Singh' },
          { score: '139/4', over: '16.1', player: 'Venkatesh Iyer' },
          { score: '151/5', over: '17.3', player: 'Nitish Rana' },
          { score: '168/6', over: '19.0', player: 'Andre Russell' },
          { score: '172/7', over: '19.3', player: 'Ramandeep Singh' }
        ]
      },
      inning2: {
        team: 'Chennai Super Kings',
        total: '184/5 (19.4 Ov)',
        overs: '19.4',
        extras: '12 (w 7, nb 1, b 1, lb 3)',
        batting: [
          { id: 'ruturaj-gaikwad', name: 'Ruturaj Gaikwad (c)', runs: 52, balls: 36, fours: 5, sixes: 2, sr: 144.44, outStatus: 'c Russell b Narine' },
          { id: 'devon-conway', name: 'Devon Conway', runs: 37, balls: 25, fours: 4, sixes: 1, sr: 148.0, outStatus: 'c Iyer b Rana' },
          { id: 'ajinkya-rahane', name: 'Ajinkya Rahane', runs: 24, balls: 17, fours: 2, sixes: 1, sr: 141.18, outStatus: 'b Varun' },
          { id: 'shivam-dube', name: 'Shivam Dube', runs: 41, balls: 20, fours: 2, sixes: 3, sr: 205.0, outStatus: 'c Rinku b Russell' },
          { id: 'ravindra-jadeja', name: 'Ravindra Jadeja', runs: 6, balls: 7, fours: 0, sixes: 0, sr: 85.71, outStatus: 'c Gurbaz b Harshit' },
          { id: 'ms-dhoni', name: 'MS Dhoni (wk)', runs: 7, balls: 4, fours: 0, sixes: 1, sr: 175.0, outStatus: 'not out' },
          { id: 'ambati-rayudu', name: 'Ambati Rayudu', runs: 5, balls: 3, fours: 1, sixes: 0, sr: 166.67, outStatus: 'not out' }
        ],
        bowling: [
          { id: 'sunil-narine', name: 'Sunil Narine', overs: 4.0, maidens: 0, runs: 37, wickets: 1, economy: 9.25 },
          { id: 'harshit-rana', name: 'Harshit Rana', overs: 4.0, maidens: 0, runs: 40, wickets: 1, economy: 10.0 },
          { id: 'varun-chakravarthy', name: 'Varun Chakravarthy', overs: 4.0, maidens: 0, runs: 33, wickets: 1, economy: 8.25 },
          { id: 'andre-russell', name: 'Andre Russell', overs: 4.0, maidens: 0, runs: 32, wickets: 1, economy: 8.0 },
          { id: 'vaibhav-arora', name: 'Vaibhav Arora', overs: 3.4, maidens: 0, runs: 30, wickets: 1, economy: 8.18 }
        ],
        fallOfWickets: [
          { score: '63/1', over: '6.2', player: 'Devon Conway' },
          { score: '102/2', over: '11.1', player: 'Ajinkya Rahane' },
          { score: '129/3', over: '14.0', player: 'Ruturaj Gaikwad' },
          { score: '162/4', over: '17.2', player: 'Shivam Dube' },
          { score: '167/5', over: '18.5', player: 'Ravindra Jadeja' }
        ]
      }
    },
    commentary: [
      { id: 'c501', ball: '19.4', over: 20, runs: 4, tag: 'FOUR', text: 'FOUR! Smashed down the ground! CSK clinch their 6th IPL Championship title in an absolute thriller in Ahmedabad!' }
    ]
  }
];

export const newsArticles = [
  {
    _id: 'n1',
    title: "Kohli's Masterclass Anchors Epic Chase at MCG",
    subtitle: 'India icon strikes sublime 78* as Australia are pushed to the brink in Champions Trophy final.',
    category: 'Match Report',
    coverImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&auto=format&fit=crop&q=80',
    author: 'CrickPulse Editorial Team',
    readTime: '5 min read',
    featured: true,
    publishedAt: new Date(),
    tags: ['IND vs AUS', 'Virat Kohli', 'Champions Trophy', 'MCG'],
    content: `In front of 88,000 roaring spectators at the Melbourne Cricket Ground, Virat Kohli once again demonstrated why he is regarded as the quintessential chase-master. Chasing Australia's imposing 195/6, Kohli built his innings with surgical precision before launching an assault in the death overs alongside Hardik Pandya.`
  },
  {
    _id: 'n2',
    title: "Pat Cummins on Bowling at the Death: 'The Margin for Error is Millimeters'",
    subtitle: 'Australian captain breaks down the tactical nuances of yorkers and slower ball variations in T20s.',
    category: 'Exclusive',
    coverImage: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&auto=format&fit=crop&q=80',
    author: 'Som Shekhar',
    readTime: '4 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 4),
    tags: ['Pat Cummins', 'Australia', 'Bowling Tactics'],
    content: `"When you have batters who can hit you 360 degrees, you cannot afford to miss your target by even two inches," explained Cummins. "We spend hours analyzing wagon wheels and pitch conditions to make split-second decisions at the top of the mark."`
  },
  {
    _id: 'n3',
    title: "ICC Releases Updated World Test Championship Points Table and Regulations",
    subtitle: 'Revamped over-rate penalties and bonus points introduced for high-scoring away draws.',
    category: 'News',
    coverImage: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&auto=format&fit=crop&q=80',
    author: 'Ravi Teja',
    readTime: '3 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 12),
    tags: ['ICC', 'WTC', 'Test Cricket', 'Rankings'],
    content: `The International Cricket Council has formally announced key revisions to the World Test Championship cycle. India and Australia maintain the top two spots with 121 and 116 points respectively.`
  },
  {
    _id: 'n4',
    title: "The Science Behind Bumrah's Deceptive Slower Delivery",
    subtitle: 'Biomechanic breakdown of how Jasprit Bumrah disguises pace off the ball with zero arm drop.',
    category: 'Analysis',
    coverImage: 'https://images.unsplash.com/photo-1512719994953-eabf50895df7?w=800&auto=format&fit=crop&q=80',
    author: 'Dr. Ian Higgins',
    readTime: '6 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 24),
    tags: ['Jasprit Bumrah', 'Fast Bowling', 'Biomechanics'],
    content: `Jasprit Bumrah's hyperextended arm and unique release point make picking the slower ball almost impossible for batters. Even the world's most aggressive hitters have routinely failed to detect the 20km/h speed difference.`
  },
  {
    _id: 'n5',
    title: "Rohit Sharma Calls for More Balanced T20 Batting Templates",
    subtitle: 'India captain discusses strike rotation, middle-overs intent and role clarity ahead of the next global tournament.',
    category: 'Exclusive',
    coverImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&auto=format&fit=crop&q=80',
    author: 'Kunal Shah',
    readTime: '4 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 30),
    tags: ['Rohit Sharma', 'India', 'T20 Cricket'],
    content: `Rohit Sharma believes modern T20 batting is no longer just about clearing the ropes. "The best teams know when to rotate, when to reset and when to attack," he said. The India captain highlighted the importance of specialist roles across powerplay, middle overs and the closing phase.`
  },
  {
    _id: 'n6',
    title: "Five Young Fast Bowlers Ready to Make a Global Impact",
    subtitle: 'Raw pace, sharp skills and fearless performances put a new generation in the spotlight.',
    category: 'Features',
    coverImage: 'https://images.unsplash.com/photo-1593766788306-28561086694e?w=800&auto=format&fit=crop&q=80',
    author: 'Neha Kapoor',
    readTime: '5 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 38),
    tags: ['Fast Bowling', 'Emerging Players', 'World Cricket'],
    content: `A fresh group of fast bowlers is combining express speed with increasingly mature control. From the new ball to the death overs, these emerging players are developing a complete range of cutters, bouncers and change-ups while performing under significant international pressure.`
  },
  {
    _id: 'n7',
    title: "England Reveal Plans for a More Flexible Test XI",
    subtitle: 'The selectors discuss batting depth and specialist roles as the red-ball calendar gets more demanding.',
    category: 'News',
    coverImage: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&auto=format&fit=crop&q=80',
    author: 'Oliver Grant',
    readTime: '3 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 44),
    tags: ['England', 'Test Cricket', 'Selection'],
    content: `England's team management has outlined a more adaptable selection strategy for the coming Test cycle. The approach will allow the side to tailor its batting and bowling combinations for conditions while still maintaining depth in the lower middle order.`
  },
  {
    _id: 'n8',
    title: "Why Spin in the Middle Overs Is Becoming Match-Deciding",
    subtitle: 'Finger spin and wrist spin are creating control while elite fields compress scoring options.',
    category: 'Analysis',
    coverImage: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&auto=format&fit=crop&q=80',
    author: 'Maya Raman',
    readTime: '6 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 50),
    tags: ['Spin Bowling', 'Tactics', 'T20 Cricket'],
    content: `The most effective spinners are now controlling the middle overs rather than merely containing runs. Teams that vary angles, speeds and field placements can force opponents into risky sweeps and over-the-top shots before the final-overs specialists return.`
  },
  {
    _id: 'n9',
    title: "New Zealand's Next Generation Begins a Crucial ODI Cycle",
    subtitle: 'A blend of experienced campaigners and emerging all-rounders takes shape for a competitive season.',
    category: 'Preview',
    coverImage: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=800&auto=format&fit=crop&q=80',
    author: 'Aarav Mehta',
    readTime: '4 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 58),
    tags: ['New Zealand', 'ODI', 'Preview'],
    content: `New Zealand enter a busy ODI period with a clear opportunity to deepen their squad. Several all-round options are challenging for places, while experienced batters remain central to the team's efforts to build momentum through the middle overs.`
  },
  {
    _id: 'n10',
    title: "The Art of the Perfect Chasing Partnership",
    subtitle: 'How strike rotation and shared pacing turn difficult totals into manageable pursuits.',
    category: 'Analysis',
    coverImage: 'https://images.unsplash.com/photo-1528148530003-8c37f3bdcefc?w=800&auto=format&fit=crop&q=80',
    author: 'Sarah Collins',
    readTime: '5 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 66),
    tags: ['Run Chase', 'Partnership', 'ODI Cricket'],
    content: `Successful chases are built on communication, situational awareness and trust between partners. The strongest pairs constantly reassess required run rate, attacking matchups and the next two or three bowling plans instead of chasing every ball.`
  },
  {
    _id: 'n11',
    title: "Women's Cricket Calendar Promises a Blockbuster Season",
    subtitle: 'A packed schedule brings domestic standouts and international stars into one major showcase.',
    category: 'News',
    coverImage: 'https://images.unsplash.com/photo-1600679472829-3044539ce8ed?w=800&auto=format&fit=crop&q=80',
    author: 'Priya Nair',
    readTime: '3 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 72),
    tags: ['Womens Cricket', 'International', 'Calendar'],
    content: `The women's cricket calendar is set to feature high-profile international series alongside expanding domestic competitions. The schedule will give established stars and emerging talent more regular opportunities to compete in a variety of formats and conditions.`
  },
  {
    _id: 'n12',
    title: "How Data Has Changed the Modern Cricket Field",
    subtitle: 'Placement models and batter heat maps are reshaping defensive and attacking fields.',
    category: 'Features',
    coverImage: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=800&auto=format&fit=crop&q=80',
    author: 'Dev Patel',
    readTime: '7 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 80),
    tags: ['Data', 'Fielding', 'Tactics'],
    content: `Captains are increasingly using wagon wheels and dismissal patterns before setting their fields. Dynamic placement now considers batter preference, match situation and bowler strengths, reducing the value of fixed field names and encouraging in-the-moment adjustments.`
  },
  {
    _id: 'n13',
    title: "South Africa Find Strength in a Fearless Top Order",
    subtitle: "An aggressive opening philosophy is reshaping the Proteas' approach across formats.",
    category: 'Match Report',
    coverImage: 'https://images.unsplash.com/photo-1531685250784-7569952593d2?w=800&auto=format&fit=crop&q=80',
    author: 'Liam van Dyk',
    readTime: '4 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 88),
    tags: ['South Africa', 'Top Order', 'Batting'],
    content: `South Africa's top order has embraced positive intent from the opening overs. By targeting the first few bowlers and refusing to allow opposition plans to settle, the Proteas are creating larger windows in which their middle order can operate freely.`
  },
  {
    _id: 'n14',
    title: "Domestic Cricket Watch: Stars Poised for a Breakthrough",
    subtitle: 'Five prolific performances underline the depth waiting just below the international level.',
    category: 'Features',
    coverImage: 'https://images.unsplash.com/photo-1562077772-3bd90403f7f0?w=800&auto=format&fit=crop&q=80',
    author: 'Anika Bose',
    readTime: '5 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 96),
    tags: ['Domestic Cricket', 'Emerging Talent', 'Watchlist'],
    content: `Consistency in domestic cricket continues to be the clearest route to higher honours. A group of batters, seamers and all-rounders has combined volume with adaptability, making their performances difficult for national selectors to overlook.`
  },
  {
    _id: 'n15',
    title: "Stadium Atmosphere: Why the Crowd Changes a Cricket Match",
    subtitle: 'Home support can alter pace, pressure and momentum at crucial moments.',
    category: 'Features',
    coverImage: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&auto=format&fit=crop&q=80',
    author: 'CrickPulse Editorial Team',
    readTime: '4 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 104),
    tags: ['Fans', 'Stadium', 'Match Atmosphere'],
    content: `Cricket stadiums can shift the rhythm of a match. From slowing down a walk to the crease to lifting a bowler after a difficult over, the crowd adds pressure and emotion that no scorecard can fully record.`
  },
  {
    _id: 'n16',
    title: "Bumrah Named in India's Squad for the High-Stakes Showdown",
    subtitle: 'The pace spearhead returns to the frame as India fine-tune combinations for a demanding series.',
    category: 'News',
    coverImage: 'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=800&auto=format&fit=crop&q=80',
    author: 'CrickPulse Editorial Team',
    readTime: '3 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 2),
    tags: ['India', 'Jasprit Bumrah', 'Team News'],
    content: `India have received a timely boost with Jasprit Bumrah in contention for the upcoming high-profile assignment. Team management are expected to manage his workload carefully, with the fast bowler likely to play a central role in both the new-ball and death phases.`
  },
  {
    _id: 'n17',
    title: "The T20 Powerplay Reset: Three Decisions Teams Must Get Right",
    subtitle: 'Opening intent, bowling matchups and fielding plans can decide the first six overs.',
    category: 'Analysis',
    coverImage: 'https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?w=800&auto=format&fit=crop&q=80',
    author: 'Maya Raman',
    readTime: '6 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 8),
    tags: ['T20', 'Powerplay', 'Match Tactics'],
    content: `The modern T20 powerplay is a short, intense tactical battle. Batting sides must balance ball-one intent with the risk of losing a key opener, while bowling captains are increasingly matching left-right combinations and field placements with specialist new-ball plans.`
  },
  {
    _id: 'n18',
    title: "Shaheen Afridi's New-Ball Blueprint Keeps Pakistan in Contention",
    subtitle: 'Swing, seam and an aggressive in-out field have made Pakistan more threatening in the opening overs.',
    category: 'Match Report',
    coverImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&auto=format&fit=crop&q=80',
    author: 'Hamza Qureshi',
    readTime: '4 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 18),
    tags: ['Pakistan', 'Shaheen Afridi', 'Fast Bowling'],
    content: `Shaheen Afridi combined traditional left-arm angle with sharper changes of pace to keep batters uncertain through the opening spell. His ability to swing the ball both ways, followed by a hard length at the stumps, remains Pakistan's clearest route to early breakthroughs.`
  },
  {
    _id: 'n19',
    title: "Inside the Nets: Gill Works on a Broader Range of Shots",
    subtitle: "India's young batter is refining his movement against spin before a demanding away series.",
    category: 'Exclusive',
    coverImage: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800&auto=format&fit=crop&q=80',
    author: 'Kunal Shah',
    readTime: '5 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 28),
    tags: ['Shubman Gill', 'Training', 'Batting'],
    content: `Shubman Gill spent an extended session in the nets refining his footwork against slower bowlers. The focus was on accessing all sides of the wicket, using the crease and finding singles in gaps before selecting the moments to accelerate.`
  },
  {
    _id: 'n20',
    title: "Australia's All-Round Depth Gives the XI a Fresh Dimension",
    subtitle: 'Multiple seam and batting options are allowing the selectors to adapt to conditions.',
    category: 'Preview',
    coverImage: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&auto=format&fit=crop&q=80',
    author: 'Oliver Grant',
    readTime: '4 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 36),
    tags: ['Australia', 'All-Rounders', 'Selection'],
    content: `Australia's growing all-rounder depth creates options without forcing specialists out of the side. The balance allows the team to strengthen the lower order, add batting depth or bring an extra seam-bowling option depending on venue and opposition.`
  },
  {
    _id: 'n21',
    title: "The Return of the Leg-Spinning Wrist Spinner",
    subtitle: 'A new wave of attacking wrist spinners is forcing captains to rethink the middle overs.',
    category: 'Features',
    coverImage: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&auto=format&fit=crop&q=80',
    author: 'Dev Patel',
    readTime: '7 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 48),
    tags: ['Leg Spin', 'Rashid Khan', 'T20 Cricket'],
    content: `Wrist spinners have returned to a position of influence in modern cricket. Their ability to attack the stumps, use the wrong'un and bowl at multiple stages of an innings makes them especially valuable when batters are trying to force a tempo change.`
  },
  {
    _id: 'n22',
    title: "New Zealand Announce Rotation Policy Across a Packed Season",
    subtitle: 'The selectors will protect workload while giving emerging players meaningful opportunities.',
    category: 'News',
    coverImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&auto=format&fit=crop&q=80',
    author: 'Aarav Mehta',
    readTime: '3 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 62),
    tags: ['New Zealand', 'Squad Rotation', 'Schedule'],
    content: `New Zealand will rotate players strategically through the coming international schedule. The policy is designed to limit workload for fast bowlers and give squad members direct experience across formats before the major events.`
  },
  {
    _id: 'n23',
    title: "The Most Complete ODI Batter: Five Traits That Separate the Elite",
    subtitle: 'Scoring zones, adaptability and strike rotation remain the fundamentals of 50-over excellence.',
    category: 'Analysis',
    coverImage: 'https://images.unsplash.com/photo-1531685250784-7569952593d2?w=800&auto=format&fit=crop&q=80',
    author: 'Sarah Collins',
    readTime: '6 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 76),
    tags: ['ODI Cricket', 'Batting', 'Analysis'],
    content: `The best ODI batters combine balance across all phases rather than specializing in one stage of the innings. Elite players can absorb pressure, rotate strike, identify matchups and accelerate sharply without relying on repeated high-risk shots.`
  },
  {
    _id: 'n24',
    title: 'The Last Ten Overs: Where Great Captains Win the Quiet Battle',
    subtitle: 'Field changes, matchups and nerve turn the closing overs into a contest of decisions.',
    category: 'Analysis',
    coverImage: 'https://images.unsplash.com/photo-1593766788306-28561086694e?w=800&auto=format&fit=crop&q=80',
    author: 'CrickPulse Editorial Team',
    readTime: '6 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 5),
    tags: ['Captaincy', 'Death Overs', 'Tactics'],
    content: `The final ten overs are often described as a test of execution. They are also a test of how quickly a captain can read the game. A batter's preferred scoring arc, the wind across the ground and a bowler's best variation can all change the safest option from one delivery to the next.\n\nThe strongest plans are flexible. Captains protect the boundary without giving away easy singles, keep a second option ready when the first misses, and use short conversations between overs to reset the field. At the other end, batters are asking the same questions: which boundary is shorter, where is the pace coming from, and can the strike be turned over before the specialist bowler returns?\n\nIn those small choices, the last ten overs become a match within the match.`
  },
  {
    _id: 'n25',
    title: 'The Fifth-Day Spell: Why Test Cricket Rewards Patience',
    subtitle: 'A wearing pitch changes the geometry of the game—and makes every over feel like a new chapter.',
    category: 'Features',
    coverImage: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&auto=format&fit=crop&q=80',
    author: 'Sarah Collins',
    readTime: '7 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 9),
    tags: ['Test Cricket', 'Bowling', 'Long Read'],
    content: `On the fifth morning, a good-length ball can become a question with no comfortable answer. The surface may grip, the rough outside a batter's off stump grows more important, and even a defensive shot asks for complete concentration. That uncertainty is what makes a final-day spell feel different from any other passage of play.\n\nFor bowlers, patience is an active skill. They build pressure with repeated areas, make small adjustments to angle and pace, and wait for a batter to reach for a ball that was not quite there. For the batting side, survival is not simply blocking: choosing which deliveries to leave, when to rotate strike and how to keep a partner settled all matter.\n\nThe scoreboard records runs and wickets. It cannot quite capture the slow accumulation of doubt that turns a quiet session into a defining one.`
  },
  {
    _id: 'n26',
    title: 'From Club Ground to Centre Stage: The Value of the Long Route',
    subtitle: 'Domestic cricket is where players learn to adapt when conditions, roles and expectations change.',
    category: 'Features',
    coverImage: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&auto=format&fit=crop&q=80',
    author: 'Anika Bose',
    readTime: '5 min read',
    featured: false,
    publishedAt: new Date(Date.now() - 3600000 * 14),
    tags: ['Domestic Cricket', 'Player Development', 'Features'],
    content: `A breakthrough rarely begins with a spotlight. It begins with long journeys, changing roles and the challenge of performing on grounds where the conditions are never quite the same twice. Domestic cricket gives players the space to meet those demands over a full season, not just in one memorable innings.\n\nA batter might learn to value a hard-earned thirty on a difficult surface. A fast bowler can discover how to create pressure when the ball is no longer new. An all-rounder has to contribute even when the match does not follow a preferred script. Those experiences build a kind of adaptability that a highlight reel cannot show.\n\nWhen a player finally steps onto the biggest stage, the journey is already part of the performance. The habits formed away from the cameras are often what make the moment look effortless.`
  }
];
