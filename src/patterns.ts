export type SecretPattern = {
  name: string;
  pattern: RegExp;
};

export const secretPatterns: SecretPattern[] = [
  // AI & LLM
  { name: "OpenAI", pattern: /sk-[A-Za-z0-9]{20,}/g },
  { name: "OpenAI Project Key", pattern: /sk-proj-[A-Za-z0-9_-]{20,}/g },
  { name: "Anthropic", pattern: /sk-ant-[A-Za-z0-9_-]{30,}/g },
  { name: "Google AI", pattern: /AIza[0-9A-Za-z_-]{35,}/g },
  { name: "HuggingFace", pattern: /hf_[A-Za-z0-9]{20,}/g },
  { name: "Replicate", pattern: /r8_[A-Za-z0-9]{20,}/g },
  {
    name: "Cohere",
    pattern: /(cohere(_api)?_key|COHERE_API_KEY)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9\-]{20,}['"]/gi
  },
  { name: "Stability AI", pattern: /sk-[A-Za-z0-9]{30,}/g },

  // Cloud Providers
  { name: "AWS Access Key", pattern: /AKIA[0-9A-Z]{16}/g },
  {
    name: "AWS Secret Key",
    pattern: /(aws_?secret_?access_?key|AWS_SECRET_ACCESS_KEY)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9/+=]{40}['"]/g
  },
  { name: "AWS Session Token", pattern: /FwoGZXIvYXdzE[A-Za-z0-9/+=]{10,}/g },
  { name: "Azure", pattern: /Azure[a-zA-Z0-9+/=]{20,}/g },
  {
    name: "Azure Storage Conn String",
    pattern: /DefaultEndpointsProtocol=https;AccountName=[^;]+;AccountKey=[^;]+;EndpointSuffix=core\.windows\.net/gi
  },
  {
    name: "DigitalOcean",
    pattern: /(digitalocean(_| )?(token|key)|do_?token|DIGITALOCEAN_ACCESS_TOKEN)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][a-f0-9]{64}['"]/gi
  },
  {
    name: "Linode",
    pattern: /(linode(_| )?(token|key)|LINODE_TOKEN)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{40,}['"]/gi
  },
  { name: "Heroku", pattern: /[hH]eroku[a-zA-Z0-9]{20,}/g },
  {
    name: "Vercel",
    pattern: /(vercel(_| )?(token|key)|VERCEL_TOKEN)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{24,}['"]/gi
  },
  { name: "Netlify", pattern: /netlify[a-zA-Z0-9]{20,}/g },

  // Development Tools
  { name: "GitHub Token", pattern: /gh[pousr]_[A-Za-z0-9_]{36,}/g },
  { name: "GitHub Fine-grained PAT", pattern: /github_pat_[A-Za-z0-9_]{80,}/g },
  { name: "GitHub App Token", pattern: /ghs_[A-Za-z0-9_]{36,}/g },
  { name: "GitHub Refresh Token", pattern: /ghr_[A-Za-z0-9_]{36,}/g },
  { name: "GitLab Token", pattern: /glpat-[A-Za-z0-9\-_]{20,}/g },
  { name: "NPM Token", pattern: /npm_[A-Za-z0-9]{20,}/g },
  { name: "Bitbucket", pattern: /[A-Za-z0-9]{92}/g },
  { name: "JetBrains", pattern: /[0-9]{4}-[A-Za-z0-9]{4,}/g },

  // Payments
  { name: "Stripe Live", pattern: /sk_live_[A-Za-z0-9]{20,}/g },
  { name: "Stripe Test", pattern: /sk_test_[A-Za-z0-9]{20,}/g },
  { name: "Stripe Publishable", pattern: /pk_live_[A-Za-z0-9]{20,}/g },
  { name: "PayPal", pattern: /A[0-9]{2}[A-Za-z0-9]{12,}/g },
  {
    name: "Paddle",
    pattern: /(paddle(_| )?(key|token|vendor)|PADDLE(_| )?(KEY|TOKEN|VENDOR_ID))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{20,}['"]/gi
  },
  { name: "Square", pattern: /sq0atp-[A-Za-z0-9]{20,}/g },

  // Communication
  { name: "Slack Bot", pattern: /xox[baprs]-[0-9A-Za-z-]{10,}/g },
  {
    name: "Slack Webhook",
    pattern: /https:\/\/hooks\.slack\.com\/services\/T[a-zA-Z0-9]+\/B[a-zA-Z0-9]+\/[a-zA-Z0-9]+/g
  },
  { name: "Discord", pattern: /MFA\.[A-Za-z0-9_-]{20,}/g },
  { name: "Telegram", pattern: /\d{8,}:[A-Za-z0-9_-]{35,}/g },
  { name: "SendGrid", pattern: /SG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}/g },
  { name: "Mailgun", pattern: /key-[A-Za-z0-9]{32}/g },
  {
    name: "AWS SES",
    pattern: /(ses(_| )?(smtp|api|secret|key|token)|AWS_SES|SES_SMTP_PASSWORD)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9/+_=]{16,}['"]/gi
  },
  {
    name: "Twilio",
    pattern: /((TWILIO_AUTH_TOKEN|twilio(_| )?auth(_| )?token)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{32}['"])|\bSK[0-9a-fA-F]{32}\b/gi
  },

  // Database
  { name: "MongoDB", pattern: /mongodb(\+srv)?:\/\/[^\s]+:[^\s]+@[^\s]+/gi },
  { name: "PostgreSQL", pattern: /postgres:\/\/[^\s]+:[^\s]+@[^\s]+/gi },
  { name: "MySQL", pattern: /mysql:\/\/[^\s]+:[^\s]+@[^\s]+/gi },
  { name: "Redis", pattern: /redis:\/\/[^:\s]+:[^@\s]+@[^:\s]+/gi },
  {
    name: "SQL Server",
    pattern: /Server=[^;]+;Database=[^;]+;User Id=[^;]+;Password=[^;]+;/gi
  },

  // Analytics & Tracking
  { name: "Google Analytics", pattern: /UA-[0-9]{1,10}-[0-9]{1,4}/g },
  { name: "Google Analytics 4", pattern: /G-[A-Z0-9]{10}/g },
  {
    name: "Mixpanel",
    pattern: /(mixpanel(_| )?(token|key|secret)|MIXPANEL(_| )?(TOKEN|KEY|SECRET))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][a-f0-9]{32}['"]/gi
  },
  {
    name: "Amplitude",
    pattern: /(amplitude(_| )?(api|key|secret)|AMPLITUDE(_| )?(API|KEY|SECRET))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][a-f0-9]{32}['"]/gi
  },
  {
    name: "Segment",
    pattern: /(segment(_| )?(write|api)?_?key|SEGMENT_WRITE_KEY)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{20,}['"]/gi
  },
  {
    name: "Hotjar",
    pattern: /(hotjar(_| )?(site|api|key|id|token)|HOTJAR(_| )?(SITE|API|KEY|ID|TOKEN))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{8,}['"]/gi
  },

  // Error Tracking
  { name: "Sentry", pattern: /https:\/\/[a-f0-9]{32}@sentry\.io\/\d+/g },
  {
    name: "Rollbar",
    pattern: /(rollbar(_| )?(access|post_server_item|token|key)|ROLLBAR(_| )?(ACCESS|POST_SERVER_ITEM|TOKEN|KEY))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{16,}['"]/gi
  },
  {
    name: "Bugsnag",
    pattern: /(bugsnag(_| )?(api|key|token)|BUGSNAG(_| )?(API|KEY|TOKEN))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{16,}['"]/gi
  },

  // Monitoring
  {
    name: "Datadog",
    pattern: /(datadog(_| )?(api|app|key|token)|DD_(API|APP)_KEY)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{20,}['"]/gi
  },
  {
    name: "New Relic",
    pattern: /(newrelic(_| )?(license|api|key|token)|NEW_RELIC(_| )?(LICENSE|API)_KEY)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{20,}['"]/gi
  },
  {
    name: "PagerDuty",
    pattern: /(pagerduty(_| )?(api|routing|integration)?_?key|PAGERDUTY(_| )?(API|ROUTING|INTEGRATION)_?KEY)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{20,}['"]/gi
  },
  {
    name: "Cloudflare",
    pattern: /(cloudflare(_| )?(api|token|key)|CLOUDFLARE(_| )?(API|TOKEN|KEY))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9]{20,}['"]/gi
  },

  // Social Media
  {
    name: "Twitter",
    pattern: /(twitter(_| )?(api|bearer|access)?_?(token|key|secret)|TWITTER(_| )?(API|BEARER|ACCESS)?_?(TOKEN|KEY|SECRET))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9_\-]{20,}['"]/gi
  },
  {
    name: "Facebook",
    pattern: /(facebook(_| )?(app|access)?_?(token|key|secret)|FACEBOOK(_| )?(APP|ACCESS)?_?(TOKEN|KEY|SECRET))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9_\-]{20,}['"]/gi
  },
  {
    name: "LinkedIn",
    pattern: /(linkedin(_| )?(client|access)?_?(token|key|secret)|LINKEDIN(_| )?(CLIENT|ACCESS)?_?(TOKEN|KEY|SECRET))[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9_\-]{20,}['"]/gi
  },

  // Security
  { name: "Private Key", pattern: /-----BEGIN (RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/g },
  { name: "SSH Private Key", pattern: /-----BEGIN OPENSSH PRIVATE KEY-----/g },
  { name: "PGP Private Key", pattern: /-----BEGIN PGP PRIVATE KEY BLOCK-----/g },
  { name: "GCP Private Key Field", pattern: /"private_key"\s*:\s*"-----BEGIN PRIVATE KEY-----/g },

  // Generic
  {
    name: "Generic API Key",
    pattern: /(api_?key|apikey|api-key)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9_\-]{16,}['"]/gi
  },
  {
    name: "Generic Secret",
    pattern: /(client_?secret|secret_?key|secret)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9_\-]{16,}['"]/gi
  },
  {
    name: "Generic Token",
    pattern: /(access_?token|auth_?token|bearer_?token|token)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][A-Za-z0-9_\-]{16,}['"]/gi
  },
  { name: "JWT", pattern: /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g },
  {
    name: "Password",
    pattern: /(password|pwd|passwd|pass)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][^'"\s]{8,}['"]/gi
  },
  {
    name: "Connection String",
    pattern: /(connection_?string|conn_?string)[a-zA-Z0-9_]*[\s]*[=:][\s]*['"][^\s]{20,}['"]/gi
  }
];
