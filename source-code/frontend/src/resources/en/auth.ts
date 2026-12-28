/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/resources/en/auth.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-09
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind resource
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-09 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AuthTextEn
 * In plain words: The screen text for one language.
 * @dependencies none beyond the platform base
 */
export const authTextEn: Readonly<Record<string, string>> = {
  'auth.common.back': 'Back',
  'auth.common.menu': 'Menu',
  'auth.common.language': 'Language',
  'auth.common.langEn': 'EN',
  'auth.common.langHi': 'हिं',
  'auth.common.loading': 'Loading...',
  'auth.common.tryAgain': 'Try again',
  'auth.welcome.title': 'Welcome to {programme}',
  'auth.welcome.sub': 'Learn road safety in three short stages and earn your Safety Ready certificate.',
  'auth.welcome.greeting': 'Hi, I\'m {assistant}. I\'ll guide you step by step. You can ask me anything about riding safely.',
  'auth.welcome.stage1': '1 Awareness',
  'auth.welcome.stage2': '2 Education',
  'auth.welcome.stage3': '3 Assessment',
  'auth.welcome.languageNote': 'Language: use the switch at the top',
  'auth.welcome.start': 'Get started',
  'auth.welcome.registered': 'I already registered',
  'auth.welcome.dealerKiosk': 'You are at {dealer} (from the QR code on the kiosk). Your certificate stays with the programme, not the dealer.',
  'auth.welcome.inactiveTitle': 'This QR code cannot be used.',
  'auth.welcome.inactiveBody': 'Please ask the dealer for a new QR code.',
  'auth.welcome.loadFailed': 'We could not open this screen. Check your signal and try again.',
  'auth.register.title': 'Create your profile',
  'auth.register.assistant': 'Tell me your name and mobile number. I will send a code to check it is you.',
  'auth.register.dealerAt': 'You are at {dealer} (from the QR code)',
  'auth.register.nameLabel': 'Your name',
  'auth.register.namePlaceholder': 'e.g. Rahul Verma',
  'auth.register.nameError': 'Please enter your name.',
  'auth.register.mobileLabel': 'Mobile number',
  'auth.register.mobilePrefix': '+91',
  'auth.register.mobilePlaceholder': '98XXXXXXXX',
  'auth.register.mobileError': 'Enter a 10-digit mobile number.',
  'auth.register.agree': 'I agree that the programme owner and its dealer may keep my details to run this programme and issue my certificate.',
  'auth.register.readAgree': 'Read what you agree to',
  'auth.register.agreeError': 'Please agree to continue.',
  'auth.register.consentNote': 'The consent wording comes from the programme owner; we show a short summary and a link to the full text.',
  'auth.register.send': 'Send code',
  'auth.register.sending': 'Sending...',
  'auth.register.alreadyTitle': 'This mobile number is already registered.',
  'auth.register.alreadyBody': 'Sign in with a code instead. Your progress is saved.',
  'auth.register.signInCode': 'Send me a code to sign in',
  'auth.register.otherNumber': 'Use another number',
  'auth.register.smsTitle': 'We could not send the text message.',
  'auth.register.smsBody': 'Check the number and your signal. You can try again, or ask the salesperson at the dealer for help.',
  'auth.register.tryAgain': 'Try again',
  'auth.register.changeNumber': 'Change the number',
  'auth.register.waitTitle': 'Too many codes were asked for this number.',
  'auth.register.waitBody': 'Please wait {minutes} minutes and try again.',
  'auth.register.failed': 'We could not register you. Please try again.',
  'auth.consent.title': 'What you agree to',
  'auth.consent.needed': 'needed for the programme',
  'auth.consent.readFull': 'Read the full text',
  'auth.consent.hideFull': 'Hide the full text',
  'auth.consent.fullFailedTitle': 'The full text did not load.',
  'auth.consent.fullFailedBody': 'Check your signal and try again. The short version above still applies.',
  'auth.consent.changeLater': 'You can change these choices later from the menu. One required choice and two optional ones, each its own tick box.',
  'auth.consent.back': 'Back to registration',
  'auth.consent.tryAgain': 'Try again',
  'auth.consent.loadFailed': 'We could not load this screen. Please try again.',
  'auth.code.title': 'Enter the code',
  'auth.code.assistant': 'I have sent a 6-digit code by text message. Type it here.',
  'auth.code.sentTo': 'Code sent to {mobile}.',
  'auth.code.changeNumber': 'Change number',
  'auth.code.digit': 'Digit {n}',
  'auth.code.wrong': 'That code is not right. Please try again.',
  'auth.code.triesLeft': 'Tries left: {n}',
  'auth.code.resend': 'Resend code',
  'auth.code.resendIn': 'Resend code in {seconds} seconds',
  'auth.code.resendNote': 'Available after 30 seconds. The number of new codes is limited.',
  'auth.code.verify': 'Verify',
  'auth.code.verifying': 'Checking...',
  'auth.code.expiredTitle': 'This code has expired.',
  'auth.code.expiredBody': 'A code works for 5 minutes. Ask for a new one and type it here.',
  'auth.code.newCode': 'Send a new code',
  'auth.code.lockedTitle': 'Too many wrong codes.',
  'auth.code.lockedBody': 'After 5 wrong tries we pause for 15 minutes to keep your number safe. Try again in {time}, or ask the salesperson at the dealer to help.',
  'auth.code.backToStart': 'Back to start',
  'auth.code.rateLimited': 'Too many codes were asked for this number. Please wait {minutes} minutes and try again.',
  'auth.code.failed': 'We could not check the code. Please try again.',
  'auth.code.sendFailed': 'We could not send the text message. Check the number and your signal, then try again.',
};
