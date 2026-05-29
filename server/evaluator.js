const zxcvbn = require('zxcvbn')
const patterns = require('./patterns')

const YEAR_REGEX = /\b(19[5-9]\d|20[0-2]\d)\b/g

function detectNigerianPatterns(password) {
  const lower = password.toLowerCase()
  const detected = []

  for (const name of patterns.igbo) {
    if (lower.includes(name)) {
      detected.push({ type: 'igbo_name', value: capitalize(name), severity: 'high' })
    }
  }
  for (const name of patterns.yoruba) {
    if (lower.includes(name)) {
      detected.push({ type: 'yoruba_name', value: capitalize(name), severity: 'high' })
    }
  }
  for (const name of patterns.hausa) {
    if (lower.includes(name)) {
      detected.push({ type: 'hausa_name', value: capitalize(name), severity: 'high' })
    }
  }
  for (const place of patterns.places) {
    if (lower.includes(place)) {
      detected.push({ type: 'nigerian_place', value: capitalize(place), severity: 'medium' })
    }
  }
  for (const svc of patterns.services) {
    if (lower.includes(svc)) {
      detected.push({ type: 'nigerian_service', value: capitalize(svc), severity: 'medium' })
    }
  }

  const years = password.match(YEAR_REGEX)
  if (years) {
    years.forEach(y => detected.push({ type: 'year_pattern', value: y, severity: 'medium' }))
  }

  for (const common of patterns.common_passwords) {
    if (lower === common) {
      detected.push({ type: 'common_password', value: common, severity: 'critical' })
    }
  }

  // Deduplicate
  const seen = new Set()
  return detected.filter(d => {
    const key = `${d.type}:${d.value}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function computeScore(zxcvbnResult, detectedPatterns) {
  // zxcvbn score 0-4 → base 0-100
  let score = (zxcvbnResult.score / 4) * 100

  const hasCritical = detectedPatterns.some(p => p.severity === 'critical')
  const hasHighNigerian = detectedPatterns.some(p => p.severity === 'high')
  const hasYear = detectedPatterns.some(p => p.type === 'year_pattern')
  const hasMedium = detectedPatterns.some(p => p.severity === 'medium')

  if (hasCritical) score = Math.min(score, 10)
  else if (hasHighNigerian && hasYear) score = Math.min(score, 15)
  else if (hasHighNigerian) score = Math.min(score, 25)
  else if (hasMedium) score = Math.min(score, 45)

  return Math.round(Math.max(5, Math.min(100, score)))
}

function generateFeedback(password, detectedPatterns, score, profile) {
  const level = profile?.literacyLevel || 'medium'
  const context = profile?.usageContext || 'general'

  const contextWarnings = {
    banking: 'For banking passwords, this is critical — Nigerian bank fraud is rising rapidly.',
    ecommerce: 'Shopping accounts with weak passwords are common fraud targets in Nigeria.',
    government: 'Government service accounts need strong passwords to protect your identity.',
    social: 'Weak social media passwords are often hijacked for scams targeting your contacts.',
    general: 'Fraudsters in Nigeria actively target accounts with predictable passwords.',
  }

  const nigerianName = detectedPatterns.find(p =>
    ['igbo_name', 'yoruba_name', 'hausa_name'].includes(p.type)
  )
  const yearPattern = detectedPatterns.find(p => p.type === 'year_pattern')
  const commonPwd = detectedPatterns.find(p => p.type === 'common_password')
  const contextWarn = contextWarnings[context] || contextWarnings.general

  if (commonPwd) {
    if (level === 'low') {
      return `This password is on a list of the most common passwords. Anyone can guess it.\n\nTry 3 random words instead, like: "mango river 45"\nThis is much harder to guess.`
    }
    if (level === 'high') {
      return `Password found in common credential lists. Entropy: near zero. Immediate replacement required.\n\nUse a password manager to generate a random 20+ character credential.`
    }
    return `This password is extremely common and appears in breach databases. It would be guessed almost instantly.\n\nReplace it with something unique — try combining 3 unrelated words.`
  }

  if (nigerianName && yearPattern) {
    if (level === 'low') {
      return `Your password has a name and a year in it. Bad people try names and years first when guessing passwords in Nigeria.\n\n${contextWarn}\n\nTry this instead:\nPick 3 words you can remember, like:\n"mango river 45"\n\nThis is much harder to guess but easy to remember.`
    }
    if (level === 'high') {
      return `Pattern detected: Nigerian ${nigerianName.type.replace('_name', '')} name "${nigerianName.value}" + year suffix "${yearPattern.value}".\n\nVulnerability: HIGH — Nigerian name-augmented dictionary attacks target this exact pattern.\n${contextWarn}\n\nRecommendation:\n• Use a password manager (Bitwarden is free)\n• Or diceware passphrase: 5+ random words\n• Example: correct-horse-battery-staple-Nigeria`
    }
    return `This password contains the name "${nigerianName.value}" and the year "${yearPattern.value}" — a combination fraudsters targeting Nigerian accounts test first.\n\n${contextWarn}\n\nTry using 3 unrelated words instead of personal information.\nExample: "mango-river-45" is far harder to guess.`
  }

  if (nigerianName) {
    if (level === 'low') {
      return `Your password has a name in it. Bad people often try names first when guessing passwords.\n\n${contextWarn}\n\nReplace the name with a random word to make it stronger.`
    }
    if (level === 'high') {
      return `Nigerian name "${nigerianName.value}" detected. High vulnerability to localized dictionary attacks.\n\n${contextWarn}\n\nReplace with high-entropy passphrase or password manager credential.`
    }
    return `We found the name "${nigerianName.value}" in your password. Attackers targeting Nigerian accounts test popular names first.\n\n${contextWarn}\n\nReplace the name with an unrelated word to improve security.`
  }

  if (score < 40) {
    if (level === 'low') {
      return `This password is easy to guess. Try using 3 unrelated words joined together, like:\n"mango-river-45"\n\nThe longer and more random, the better.`
    }
    if (level === 'high') {
      return `Low entropy password. Susceptible to brute-force attacks.\n\nRecommendation: Minimum 16 characters, mixed character classes, no dictionary words. Consider a password manager.`
    }
    return `This password could be guessed quickly. Try making it longer (12+ characters) and mixing letters, numbers, and symbols.\n\nExample: "mango-River-45!" is much stronger.`
  }

  if (score < 70) {
    if (level === 'low') {
      return `Not bad! To make it even stronger, add a symbol like ! or @ somewhere in the middle.`
    }
    if (level === 'high') {
      return `Moderate entropy. Acceptable for low-risk accounts. For banking or email, aim for 80+ score with 16+ characters.`
    }
    return `Decent password. Adding a symbol (! @ # $) and making it longer would make it significantly stronger.`
  }

  if (level === 'low') return `Great password! It is hard to guess. Keep using passwords like this.`
  if (level === 'high') return `Strong password. Good entropy. Ensure you're not reusing this across multiple accounts.`
  return `Strong password! Make sure you use a different password for each account to stay safe.`
}

function buildProblems(password, detectedPatterns) {
  const problems = []

  // Pattern-specific problems only — no overlap with feedback message
  detectedPatterns.forEach(p => {
    if (p.type === 'igbo_name') problems.push(`Contains Igbo name "${p.value}" — easily guessed`)
    else if (p.type === 'yoruba_name') problems.push(`Contains Yoruba name "${p.value}" — easily guessed`)
    else if (p.type === 'hausa_name') problems.push(`Contains Hausa name "${p.value}" — easily guessed`)
    else if (p.type === 'nigerian_place') problems.push(`Contains Nigerian location "${p.value}"`)
    else if (p.type === 'nigerian_service') problems.push(`Contains Nigerian bank/service name "${p.value}"`)
    else if (p.type === 'year_pattern') problems.push(`Contains predictable year "${p.value}"`)
    else if (p.type === 'common_password') problems.push(`Matches a known breached password`)
  })

  // Composition issues — only flag if score is not already strong
  if (password.length < 8) {
    problems.push('Too short — minimum 8 characters required')
  } else if (password.length < 12) {
    problems.push(`Only ${password.length} characters — 12 or more recommended`)
  }

  // Only flag missing character classes if password is short or weak
  if (password.length < 16) {
    if (!/[A-Z]/.test(password)) problems.push('No uppercase letters')
    if (!/[0-9]/.test(password)) problems.push('No numbers')
    if (!/[^A-Za-z0-9]/.test(password)) problems.push('No special characters (e.g. ! @ # $)')
  }

  return problems
}

function buildRecommendations(detectedPatterns, score, profile) {
  const recs = []
  const level = profile?.literacyLevel || 'medium'

  const hasName = detectedPatterns.some(p => ['igbo_name','yoruba_name','hausa_name'].includes(p.type))
  const hasYear = detectedPatterns.some(p => p.type === 'year_pattern')
  const hasCommon = detectedPatterns.some(p => p.type === 'common_password')
  const hasPlace = detectedPatterns.some(p => p.type === 'nigerian_place')
  const hasService = detectedPatterns.some(p => p.type === 'nigerian_service')

  if (hasCommon) {
    recs.push('Create a completely new password — this one is publicly known')
  }
  if (hasName && hasYear) {
    recs.push('Replace both the name and year with unrelated words')
  } else {
    if (hasName) recs.push('Replace the name with a random unrelated word')
    if (hasYear) recs.push('Remove the year — avoid birth years or recent years')
  }
  if (hasPlace) recs.push('Remove the location name — Nigerian places are commonly tested')
  if (hasService) recs.push('Remove the bank or service name from your password')

  // Only add length/complexity rec if no pattern recs already cover it
  if (score < 60 && recs.length === 0) {
    if (level === 'low') recs.push('Try 3 random words joined together: e.g. "mango-river-45"')
    else if (level === 'high') recs.push('Use a password manager to generate a 20+ character credential')
    else recs.push('Make it longer (12+ characters) and add symbols like ! @ # $')
  }

  if (recs.length === 0) recs.push('Enable two-factor authentication (2FA) for extra security')

  return recs
}

function evaluate(password, profile = {}) {
  const zResult = zxcvbn(password)
  const detectedPatterns = detectNigerianPatterns(password)
  const score = computeScore(zResult, detectedPatterns)
  const problems = buildProblems(password, detectedPatterns)
  const feedbackMessage = generateFeedback(password, detectedPatterns, score, profile)
  const recommendations = buildRecommendations(detectedPatterns, score, profile)

  return {
    strengthScore: score,
    guessAttempts: zResult.guesses,
    timeToCrack: zResult.crack_times_display.offline_slow_hashing_1e4_per_second,
    detectedPatterns,
    problems,
    breachMatch: detectedPatterns.some(p => p.type === 'common_password'),
    feedbackMessage,
    recommendations,
    literacyTier: profile?.literacyLevel || 'medium',
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

module.exports = { evaluate, detectNigerianPatterns, patterns }
