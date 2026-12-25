export const VERIFICATION_TEXT = {
  pageTitle: 'Verify Your Email',
  pageSubtitle:
    'Enter the verification token sent to your email address to activate patient access and link your medical record.',
  tokenLabel: 'Verification Token',
  tokenPlaceholder: 'Paste your verification token from email',
  submitLabel: 'Verify Email',
  verifyingLabel: 'Verifying…',
  successMessage:
    'Email verified! Your patient account is now linked. You can view your record in Profile.',
  errorFallback: 'Invalid or expired verification token.',
  resendPrompt: 'Need a new verification token?',
  resendButton: 'Resend Verification Email',
  resendingLabel: 'Sending…',
  resendSuccess: 'A new verification token has been emailed.',
  resendError: 'Could not resend verification email. Wait 1 minute and retry.',
  backToProfile: 'Go to Profile',
  backToLogin: 'Back to Sign In',
  backToHome: 'Go to Home',
  unverifiedBannerTitle: 'Verify your email to access your medical records',
  unverifiedBannerAction: 'Verify now',
} as const
